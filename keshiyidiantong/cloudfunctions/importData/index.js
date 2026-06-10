const cloud = require('wx-server-sdk')
cloud.init()

const db = cloud.database()

exports.main = async (event, context) => {
  const { fileID } = event
  
  try {
    const fileContent = await cloud.downloadFile({
      fileID: fileID
    })
    
    const buffer = fileContent.fileContent
    
    const data = parseExcel(buffer)
    
    let count = 0
    for (const item of data) {
      if (item.name && item.hours) {
        const existing = await db.collection('teachers').where({
          name: item.name
        }).get()
        
        if (existing.data.length > 0) {
          await db.collection('teachers').doc(existing.data[0]._id).update({
            data: {
              hours: item.hours,
              confirmed: false,
              confirmTime: null
            }
          })
        } else {
          await db.collection('teachers').add({
            data: {
              name: item.name,
              hours: item.hours,
              confirmed: false,
              confirmTime: null,
              createTime: new Date().toISOString()
            }
          })
        }
        count++
      }
    }
    
    return {
      success: true,
      count: count,
      message: `成功导入${count}条数据`
    }
  } catch (err) {
    console.error('导入失败:', err)
    return {
      success: false,
      message: '导入失败，请检查文件格式'
    }
  }
}

function parseExcel(buffer) {
  const data = []
  const str = buffer.toString('utf-8')
  const lines = str.split('\n')
  
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (line) {
      const parts = line.split('\t')
      if (parts.length >= 2) {
        data.push({
          name: parts[0].trim(),
          hours: parseFloat(parts[1].trim()) || 0
        })
      }
    }
  }
  
  return data
}