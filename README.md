# 🧠 脑科学记单词

<p align="center">
  <img src="./public/brain.svg" width="120" alt="脑科学记单词 Logo">
</p>

<p align="center">
  <b>基于脑科学理论的儿童英语单词记忆应用</b><br>
  专为6-10岁中国小学生设计，让英语学习变得简单有趣
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind-3.0-38B2AC?logo=tailwind-css" alt="Tailwind">
  <img src="https://img.shields.io/badge/PWA-Supported-5A0FC8?logo=pwa" alt="PWA">
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License">
</p>

---

## ✨ 核心特性

### 🧪 脑科学驱动
- **间隔重复算法 (SM-2)** - 基于艾宾浩斯遗忘曲线，智能安排复习时间
- **多感官学习** - 视觉(图片) + 听觉(发音) + 动觉(互动)，建立多重记忆锚点
- **主动回忆测试** - 先回忆再验证，强化记忆提取能力
- **短时高频** - 每次5-10分钟，符合儿童注意力特点

### 🎮 游戏化设计
- **经验值 & 等级系统** - 学习获得经验，升级更有动力
- **成就徽章** - 解锁各种成就，记录学习里程碑
- **连续打卡** - 培养每日学习习惯
- **进度可视化** - 直观的学习进度展示

### 📚 学习内容
- **53个精选单词** - 覆盖11个主题分类
- **音标标注** - 帮助正确发音
- **例句学习** - 在语境中理解单词
- **分类学习** - 按主题系统学习

### 🎯 技术亮点
- **PWA 支持** - 可安装为桌面/手机应用，离线使用
- **Web Speech API** - 原生语音合成，无需额外依赖
- **本地存储** - 学习数据保存在本地，隐私安全
- **响应式设计** - 完美适配手机和平板

---

## 🚀 快速开始

### 在线体验
访问部署地址即可使用（支持安装为 PWA）

### 本地开发

```bash
# 克隆项目
git clone https://github.com/chenhaubin/word-memory-app.git
cd word-memory-app

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

---

## 🧠 脑科学原理

### 间隔重复 (Spaced Repetition)
根据艾宾浩斯遗忘曲线，我们在即将遗忘时进行复习，可以最大化记忆效率：

| 级别 | 复习间隔 | 状态 |
|------|----------|------|
| 1 | 1天后 | 初学 |
| 2 | 3天后 | 熟悉 |
| 3 | 7天后 | 掌握 |
| 4 | 14天后 | 熟练 |
| 5 | 30天后 | 精通 |

### 多感官编码
大脑通过多个感官通道接收信息时，会形成更牢固的记忆：
- 👁️ **视觉** - 图片 + 文字
- 👂 **听觉** - 单词发音 + 例句
- ✍️ **动觉** - 点击、选择等互动

### 主动回忆 (Active Recall)
相比被动阅读，主动从记忆中提取信息能显著提升记忆效果：
- 先尝试回忆单词意思
- 再查看正确答案
- 根据记忆清晰度评分

---

## 📁 项目结构

```
word-memory-app/
├── public/              # 静态资源
│   ├── manifest.json    # PWA 配置
│   ├── sw.js           # Service Worker
│   └── brain.svg       # 应用图标
├── src/
│   ├── components/      # UI 组件
│   ├── pages/          # 页面组件
│   │   ├── HomePage.tsx    # 首页
│   │   ├── StudyPage.tsx   # 学习页面
│   │   ├── ReviewPage.tsx  # 复习页面
│   │   └── StatsPage.tsx   # 统计页面
│   ├── data/
│   │   └── words.ts    # 单词数据库
│   ├── utils/
│   │   ├── spacedRepetition.ts  # 间隔重复算法
│   │   ├── storage.ts           # 本地存储管理
│   │   └── speech.ts            # 语音合成
│   ├── types/
│   │   └── index.ts    # TypeScript 类型定义
│   ├── App.tsx         # 主应用组件
│   ├── main.tsx        # 入口文件
│   └── index.css       # 样式文件
├── index.html
├── tailwind.config.js
├── package.json
└── README.md
```

---

## 📊 单词库分类

| 分类 | 数量 | 示例单词 |
|------|------|----------|
| 🐱 动物 | 5 | cat, dog, bird, fish, rabbit |
| 🍎 水果 | 5 | apple, banana, orange, grape, watermelon |
| 🎨 颜色 | 5 | red, blue, green, yellow, purple |
| 🔢 数字 | 5 | one, two, three, four, five |
| 👨‍👩‍👧‍👦 家人 | 4 | mom, dad, sister, brother |
| 👤 身体 | 5 | eye, ear, nose, mouth, hand |
| 🏫 学校 | 5 | book, pen, bag, desk, chair |
| 🍚 食物 | 5 | rice, bread, milk, egg, cake |
| ☀️ 天气 | 4 | sun, rain, cloud, snow |
| 🏃 动作 | 5 | run, jump, walk, swim, sing |
| ⭐ 形容词 | 5 | big, small, happy, hot, cold |

---

## 🎯 未来计划

- [ ] 添加更多单词和分类
- [ ] 图片资源优化（真实图片/插图）
- [ ] 听写练习模式
- [ ] 单词拼写游戏
- [ ] 家长监控面板
- [ ] 学习报告导出
- [ ] 多人排行榜
- [ ] AI 语音评测

---

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本项目
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'feat: add amazing feature'`)
4. 推送分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

---

## 📄 许可证

本项目基于 [MIT](LICENSE) 许可证开源。

---

<p align="center">
  用 ❤️ 和 🧠 为孩子打造
</p>