# TabBar 图标说明

由于微信小程序要求 tabBar 图标必须是 PNG 格式的本地图片，需要您手动准备以下图标文件：

## 需要的图标文件

| 图标名称 | 用途 | 尺寸建议 |
|---------|------|---------|
| home.png | 首页默认图标 | 81px × 81px |
| home-active.png | 首页选中图标 | 81px × 81px |
| search.png | 搜索默认图标 | 81px × 81px |
| search-active.png | 搜索选中图标 | 81px × 81px |
| admin.png | 管理员默认图标 | 81px × 81px |
| admin-active.png | 管理员选中图标 | 81px × 81px |

## 获取图标

您可以：
1. 使用图标制作工具（如 Iconfont、Figma）创建
2. 从免费图标库下载（如 Flaticon、Iconscout）
3. 使用简单的纯色图标占位

## 图标颜色建议

- 默认状态：灰色 (#666666)
- 选中状态：主题色 (#1989fa)

## 临时方案

如果您暂时没有图标，可以先删除 app.json 中的 tabBar 配置，使用小程序的页面跳转方式代替。