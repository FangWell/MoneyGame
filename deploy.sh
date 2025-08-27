#!/bin/bash

# 财富模拟器 GitHub 部署脚本
# 使用方法：./deploy.sh YOUR_USERNAME YOUR_REPO_NAME

# 检查参数
if [ $# -ne 2 ]; then
    echo "使用方法: $0 YOUR_USERNAME YOUR_REPO_NAME"
    echo "例如: $0 fangwell money-game"
    exit 1
fi

USERNAME=$1
REPO_NAME=$2

echo "🚀 开始部署财富模拟器到GitHub..."
echo "👤 用户名: $USERNAME"
echo "📦 仓库名: $REPO_NAME"

# 设置远程仓库
echo "🔗 连接远程仓库..."
git remote add origin https://github.com/$USERNAME/$REPO_NAME.git 2>/dev/null || git remote set-url origin https://github.com/$USERNAME/$REPO_NAME.git

# 确保在main分支
echo "🌿 切换到main分支..."
git branch -M main

# 推送到GitHub
echo "📤 推送代码到GitHub..."
git push -u origin main

echo ""
echo "✅ 代码已成功推送到GitHub!"
echo ""
echo "📋 接下来的步骤："
echo "1. 访问: https://github.com/$USERNAME/$REPO_NAME"
echo "2. 点击 Settings 选项卡"
echo "3. 在左侧菜单中找到 'Pages'"
echo "4. 在 'Source' 下选择 'Deploy from a branch'"
echo "5. 选择 'main' 分支和 '/ (root)' 文件夹"
echo "6. 点击 'Save'"
echo "7. 等待几分钟后，你的网站将在以下地址可用:"
echo "   🌐 https://$USERNAME.github.io/$REPO_NAME/"
echo ""
echo "🎉 完成! 享受你的财富模拟器游戏吧!"
