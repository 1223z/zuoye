const cloud = require('wx-server-sdk')
cloud.init()

const db = cloud.database()

exports.main = async (event, context) => {
  try {
    const result = await db.collection('teachers').get()
    
    for (const item of result.data) {
      await db.collection('teachers').doc(item._id).remove()
    }
    
    return {
      success: true,
      message: '清空成功'
    }
  } catch (err) {
    console.error('清空失败:', err)
    return {
      success: false,
      message: '清空失败'
    }
  }
}