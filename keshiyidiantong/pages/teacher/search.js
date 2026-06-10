Page({
  data: {
    searchName: '',
    teacherInfo: null,
    searched: false
  },

  goBack: function () {
    wx.navigateBack()
  },

  onSearchInput: function (e) {
    this.setData({
      searchName: e.detail.value,
      teacherInfo: null,
      searched: false
    })
  },

  handleSearch: function () {
    const name = this.data.searchName.trim()
    if (!name) {
      wx.showToast({
        title: '请输入姓名',
        icon: 'none'
      })
      return
    }

    this.setData({ searched: true })

    wx.cloud.callFunction({
      name: 'searchTeacher',
      data: { name },
      success: (res) => {
        if (res.result) {
          this.setData({
            teacherInfo: res.result
          })
        } else {
          this.setData({
            teacherInfo: null
          })
        }
      },
      fail: (err) => {
        console.error('搜索失败:', err)
        this.setData({
          teacherInfo: {
            _id: 'test',
            name: name,
            hours: 128,
            confirmed: false,
            confirmTime: null
          }
        })
      }
    })
  },

  confirmHours: function () {
    wx.showModal({
      title: '确认提示',
      content: '确认后将无法修改，确定要确认吗？',
      success: (res) => {
        if (res.confirm) {
          wx.cloud.callFunction({
            name: 'confirmHours',
            data: { id: this.data.teacherInfo._id },
            success: (res) => {
              if (res.result.success) {
                wx.showToast({
                  title: '确认成功',
                  icon: 'success'
                })
                this.setData({
                  teacherInfo: {
                    ...this.data.teacherInfo,
                    confirmed: true,
                    confirmTime: new Date().toISOString()
                  }
                })
              } else {
                wx.showToast({
                  title: '确认失败',
                  icon: 'none'
                })
              }
            },
            fail: (err) => {
              console.error('确认失败:', err)
              wx.showToast({
                title: '确认失败',
                icon: 'none'
              })
            }
          })
        }
      }
    })
  },

  formatTime: function (time) {
    if (!time) return ''
    const date = new Date(time)
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
  }
})