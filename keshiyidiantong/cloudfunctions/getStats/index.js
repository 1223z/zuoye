const cloud = require('wx-server-sdk')
cloud.init()

const db = cloud.database()

exports.main = async (event, context) => {
  const { detail } = event
  
  try {
    const result = await db.collection('teachers').get()
    const list = result.data
    
    const confirmed = list.filter(item => item.confirmed).length
    const unconfirmed = list.length - confirmed
    
    if (detail) {
      return {
        total: list.length,
        confirmed,
        unconfirmed,
        list: list.sort((a, b) => {
          if (a.confirmed === b.confirmed) return 0
          return a.confirmed ? 1 : -1
        })
      }
    } else {
      return {
        total: list.length,
        confirmed,
        unconfirmed
      }
    }
  } catch (err) {
    console.error('获取统计失败:', err)
    return {
      total: 0,
      confirmed: 0,
      unconfirmed: 0,
      list: []
    }
  }
}