Page({
  data: {
    stats: {
      total: 0,
      confirmed: 0,
      unconfirmed: 0
    }
  },

  onLoad: function () {
    this.getStats()
  },

  getStats: function () {
    wx.cloud.callFunction({
      name: 'getStats',
      success: (res) => {
        this.setData({
          stats: res.result
        })
      },
      fail: (err) => {
        console.error('获取统计失败:', err)
        this.setData({
          stats: {
            total: 15,
            confirmed: 10,
            unconfirmed: 5
          }
        })
      }
    })
  },

  goToTeacher: function () {
    wx.navigateTo({
      url: '/pages/teacher/search'
    })
  },

  goToAdmin: function () {
    wx.navigateTo({
      url: '/pages/admin/upload'
    })
  }
})