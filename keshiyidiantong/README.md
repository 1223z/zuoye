# 课时量核对系统

一个基于微信小程序云开发的教师课时量核对系统。

## 功能概述

### 🎯 教师端
- 搜索姓名查询课时量
- 核对并确认课时数据
- 查看确认状态

### 👩‍💼 管理员端
- 上传Excel文件导入数据
- 查看确认进度统计
- 管理教师数据

## 项目结构

```
├── app.js                    # 小程序入口文件
├── app.json                  # 小程序配置
├── app.wxss                  # 全局样式
├── project.config.json       # 项目配置
├── pages/
│   ├── index/                # 首页（角色选择）
│   ├── teacher/              # 教师端页面
│   │   └── search.js/wxml/wxss
│   └── admin/                # 管理员端页面
│       ├── upload.js/wxml/wxss
│       └── stats.js/wxml/wxss
├── cloudfunctions/           # 云函数
│   ├── searchTeacher/        # 搜索教师
│   ├── confirmHours/         # 确认课时
│   ├── getStats/             # 获取统计
│   ├── importData/           # 导入数据
│   └── clearData/            # 清空数据
└── images/                   # 图标资源
```

## 数据结构

### 教师课时数据 (teachers集合)

```json
{
  "_id": "自动生成",
  "name": "张三",
  "hours": 120,
  "confirmed": false,
  "confirmTime": null,
  "createTime": "2024-01-01T00:00:00Z"
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| _id | string | 文档ID（自动生成） |
| name | string | 教师姓名 |
| hours | number | 课时量 |
| confirmed | boolean | 是否已确认 |
| confirmTime | string | 确认时间（ISO格式） |
| createTime | string | 创建时间（ISO格式） |

## 技术栈

- **框架**: 微信小程序原生框架
- **数据库**: 微信云开发数据库
- **存储**: 微信云存储
- **计算**: 微信云函数

## 部署步骤

### 1. 配置小程序
- 在微信开发者工具中导入项目
- 在 `app.js` 中配置云开发环境ID

### 2. 创建数据库集合
- 在云开发控制台创建 `teachers` 集合

### 3. 上传云函数
- 在微信开发者工具中右键云函数文件夹选择"上传并部署"

### 4. 准备图标
- 在 `images/` 目录放入tabBar图标（PNG格式）

### 5. 测试运行
- 使用微信开发者工具预览或真机调试

## Excel导入格式

导入的Excel文件需包含以下列：

| 列名 | 说明 |
|------|------|
| 姓名 | 教师姓名 |
| 课时量 | 数字格式的课时数量 |

> 注意：第一行为表头，数据从第二行开始

## 开发注意事项

1. 云函数需要在微信开发者工具中上传部署
2. 首次使用需要开通云开发环境
3. 数据库权限需设置为"所有用户可读，仅创建者可写"
4. Excel文件通过云存储上传后解析

## 版本历史

- v1.0.0 - 初始版本，包含基本功能