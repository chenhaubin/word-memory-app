# 🐛 问题排查记录 (Troubleshooting Log)

记录开发过程中遇到的问题及解决方案，避免重复踩坑。

---

## 📅 2026-02-09

### 问题：Tailwind CSS 样式未生效

**现象：**
- 页面构建成功，但显示效果异常（纯文本样式）
- 按钮没有背景色、圆角、阴影等样式
- 检查构建产物 `dist/assets/index-xxx.css` 只有 **856 字节**
- CSS 文件中包含未处理的 Tailwind 指令如 `@tailwind`、`@apply`

**根因分析：**
```
package.json 中使用的是 Tailwind CSS v4.1.18
但项目配置是 v3 格式（tailwind.config.js 使用 ES Module 导出）

Tailwind v4 与 v3 配置不兼容，导致 PostCSS 没有正确处理 Tailwind 指令
```

**错误配置：**
```javascript
// tailwind.config.js (v3 格式)
export default {  // ❌ ES Module 导出
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // ...
}

// package.json
tailwindcss: "^4.1.18"  // ❌ v4 版本
```

**解决方案：**

1. **降级 Tailwind 到 v3 稳定版**
```bash
npm install tailwindcss@3.4.17 --save-dev
```

2. **添加 PostCSS 配置文件**
```javascript
// postcss.config.js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

3. **确保 Tailwind 配置使用 CommonJS**
```javascript
// tailwind.config.js (修正后)
/** @type {import('tailwindcss').Config} */
module.exports = {  // ✅ CommonJS 导出
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { /* ... */ },
  plugins: [],
}
```

**验证结果：**
```
构建后 CSS 文件：21.19 kB ✅（包含所有工具类）
页面样式：渐变背景、彩色按钮、阴影卡片全部正常 ✅
```

**经验教训：**
- ⚠️ Tailwind v4 目前处于早期版本，配置方式与 v3 完全不兼容
- ✅ 新项目建议使用 Tailwind v3 稳定版 (3.4.x)
- 🔍 构建后务必检查 `dist/assets/*.css` 文件大小，正常应在 10KB 以上
- 📝 如果 CSS < 1KB 且包含 `@tailwind` 指令，说明 PostCSS 处理失败

---

## 📋 快速检查清单

部署前检查：
- [ ] `npm run build` 无报错
- [ ] `dist/assets/*.css` 文件大小 > 10KB
- [ ] 本地 `npm run preview` 查看效果正常
- [ ] 图标和字体正确加载（无 404）

---

*最后更新：2026-02-09*
