const cloud = require('wx-server-sdk')
cloud.init()

const db = cloud.database()

exports.main = async (event, context) => {
  const { id } = event
  
  try {
    const result = await db.collection('teachers').doc(id).update({
      data: {
        confirmed: true,
        confirmTime: new Date().toISOString()
      }
    })
    
    return {
      success: result.stats.updated > 0,
      message: result.stats.updated > 0 ? '确认成功' : '未找到记录'
    }
  } catch (err) {
    console.error('确认失败:', err)
    return {
      success: false,
      message: '确认失败'
    }
  }
}