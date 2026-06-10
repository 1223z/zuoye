const cloud = require('wx-server-sdk')
cloud.init()

const db = cloud.database()

exports.main = async (event, context) => {
  const { name } = event
  
  try {
    const result = await db.collection('teachers').where({
      name: db.RegExp({
        regexp: name,
        options: 'i'
      })
    }).get()
    
    if (result.data.length > 0) {
      return result.data[0]
    } else {
      return null
    }
  } catch (err) {
    console.error('搜索失败:', err)
    return null
  }
}