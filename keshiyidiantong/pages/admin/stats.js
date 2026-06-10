Page({
  data: {
    stats: {
      total: 0,
      confirmed: 0,
      unconfirmed: 0
    },
    list: [],
    activeTab: 'all',
    filteredList: []
  },

  onLoad: function () {
    this.getData()
  },

  getData: function () {
    wx.showLoading({
      title: '加载中...'
    })
    wx.cloud.callFunction({
      name: 'getStats',
      data: { detail: true },
      success: (res) => {
        wx.hideLoading()
        const result = res.result
        this.setData({
          stats: {
            total: result.total,
            confirmed: result.confirmed,
            unconfirmed: result.unconfirmed
          },
          list: result.list || [],
          filteredList: result.list || []
        })
      },
      fail: (err) => {
        wx.hideLoading()
        console.error('获取数据失败:', err)
        this.setData({
          stats: {
            total: 15,
            confirmed: 10,
            unconfirmed: 5
          },
          list: [
            { _id: '1', name: '张三', hours: 120, confirmed: true, confirmTime: '2024-01-15T10:30:00Z' },
            { _id: '2', name: '李四', hours: 108, confirmed: true, confirmTime: '2024-01-15T11:20:00Z' },
            { _id: '3', name: '王五', hours: 145, confirmed: false, confirmTime: null },
            { _id: '4', name: '赵六', hours: 98, confirmed: false, confirmTime: null },
            { _id: '5', name: '钱七', hours: 132, confirmed: true, confirmTime: '2024-01-14T09:15:00Z' }
          ],
          filteredList: [
            { _id: '1', name: '张三', hours: 120, confirmed: true, confirmTime: '2024-01-15T10:30:00Z' },
            { _id: '2', name: '李四', hours: 108, confirmed: true, confirmTime: '2024-01-15T11:20:00Z' },
            { _id: '3', name: '王五', hours: 145, confirmed: false, confirmTime: null },
            { _id: '4', name: '赵六', hours: 98, confirmed: false, confirmTime: null },
            { _id: '5', name: '钱七', hours: 132, confirmed: true, confirmTime: '2024-01-14T09:15:00Z' }
          ]
        })
      }
    })
  },

  setTab: function (tab) {
    this.setData({
      activeTab: tab
    })
    this.filterList()
  },

  filterList: function () {
    const { list, activeTab } = this.data
    let filtered = list
    if (activeTab === 'confirmed') {
      filtered = list.filter(item => item.confirmed)
    } else if (activeTab === 'unconfirmed') {
      filtered = list.filter(item => !item.confirmed)
    }
    this.setData({
      filteredList: filtered
    })
  },

  formatTime: function (time) {
    if (!time) return ''
    const date = new Date(time)
    return `${date.getMonth() + 1}/${date.getDate()}`
  }
})