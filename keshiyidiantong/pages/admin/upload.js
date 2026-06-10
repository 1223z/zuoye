Page({
  data: {
    selectedFile: ''
  },

  goBack: function () {
    wx.navigateBack()
  },

  chooseFile: function () {
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      success: (res) => {
        const file = res.tempFiles[0]
        const ext = file.name.split('.').pop().toLowerCase()
        if (ext !== 'xlsx' && ext !== 'xls') {
          wx.showToast({
            title: '请选择Excel文件',
            icon: 'none'
          })
          return
        }
        this.setData({
          selectedFile: file.name
        })
        this.uploadFile(file)
      },
      fail: () => {
        wx.showToast({
          title: '选择文件失败',
          icon: 'none'
        })
      }
    })
  },

  uploadFile: function (file) {
    wx.showLoading({
      title: '上传中...'
    })
    wx.cloud.uploadFile({
      cloudPath: 'excel/' + Date.now() + '-' + file.name,
      filePath: file.path,
      success: (res) => {
        this.importData(res.fileID)
      },
      fail: (err) => {
        wx.hideLoading()
        console.error('上传失败:', err)
        wx.showToast({
          title: '上传失败',
          icon: 'none'
        })
      }
    })
  },

  importData: function (fileID) {
    wx.cloud.callFunction({
      name: 'importData',
      data: { fileID },
      success: (res) => {
        wx.hideLoading()
        if (res.result.success) {
          wx.showToast({
            title: `成功导入${res.result.count}条数据`,
            icon: 'success'
          })
          this.setData({ selectedFile: '' })
        } else {
          wx.showToast({
            title: res.result.message || '导入失败',
            icon: 'none'
          })
        }
      },
      fail: (err) => {
        wx.hideLoading()
        console.error('导入失败:', err)
        wx.showToast({
          title: '导入失败',
          icon: 'none'
        })
      }
    })
  },

  uploadData: function () {
    if (!this.data.selectedFile) {
      wx.showToast({
        title: '请先选择文件',
        icon: 'none'
      })
      return
    }
  },

  goToStats: function () {
    wx.navigateTo({
      url: '/pages/admin/stats'
    })
  },

  showSample: function () {
    wx.showModal({
      title: '下载模板',
      content: '模板包含两列：姓名、课时量。第一行为表头，从第二行开始填写数据。',
      showCancel: false
    })
  },

  clearData: function () {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有教师数据吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          wx.cloud.callFunction({
            name: 'clearData',
            success: (res) => {
              if (res.result.success) {
                wx.showToast({
                  title: '清空成功',
                  icon: 'success'
                })
              }
            },
            fail: () => {
              wx.showToast({
                title: '清空失败',
                icon: 'none'
              })
            }
          })
        }
      }
    })
  }
})