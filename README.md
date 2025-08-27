# 财富模拟器 💰

![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

这是一个模仿Neal.fun的Spend Money游戏的中文版本。你可以模拟拥有大量资金并体验如何花费它们。

## 🎮 在线试玩

[点击这里开始游戏](https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/) *(创建GitHub Pages后更新此链接)*

## ✨ 特点

- 🇨🇳 **中文界面**：完全本土化的用户体验
- 💸 **大额资金**：从1000亿人民币开始你的花钱之旅
- 🛍️ **丰富商品**：包含食物、日常用品、科技产品、交通工具、奢侈品、资产投资等多个类别
- 📈 **利息收入**：每秒根据剩余金额自动增加利息（可调节利率0-20%）
- 📊 **实时统计**：动态显示已花费金额和剩余金额
- 💾 **自动存档**：游戏进度自动保存到本地
- 📱 **响应式设计**：支持手机、平板、电脑多端访问

## 🎯 如何游玩

1. 🌐 打开游戏网页
2. 👀 浏览可购买的物品列表
3. ➕ 点击"+"按钮添加物品，点击"-"按钮移除
4. 📈 调整利率滑块来改变收入速度
5. 💰 观察顶部的金额变化
6. 🎉 尽情享受花钱的乐趣！

## 🛠️ 技术实现

- **前端技术栈**：
  - HTML5 - 页面结构
  - CSS3 - 样式设计（包含响应式布局）
  - 原生JavaScript - 游戏逻辑
- **特色功能**：
  - 平滑数值动画
  - 本地存储
  - 利息计算系统
  - 分类筛选

## 🚀 本地运行

### 方法一：直接打开
```bash
# 克隆项目
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME

# 直接在浏览器中打开 index.html 文件
open index.html  # macOS
# 或双击 index.html 文件
```

### 方法二：使用本地服务器
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (需要安装 http-server)
npx http-server

# 然后在浏览器中访问 http://localhost:8000
```

## 📦 项目结构

```
├── index.html          # 主页面
├── css/
│   ├── reset.css      # 样式重置
│   └── style.css      # 主样式文件
├── js/
│   ├── app.js         # 主要游戏逻辑
│   └── products.js    # 商品数据
├── images/            # 商品图片资源
└── README.md          # 项目说明
```

## 🎨 预览截图

*（建议添加游戏截图）*

## 🤝 贡献

欢迎提交 Issues 和 Pull Requests！

## 📄 许可证

MIT License

## 🙏 致谢

- 灵感来源：[Neal.fun - Spend Bill Gates' Money](https://neal.fun/spend/)
- 商品数据基于中国市场真实价格
