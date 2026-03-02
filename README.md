# 楼梯踏步石材质指南

一个响应式网站，详细介绍不同材质楼梯踏步石的优缺点、比较图表和选择建议。

## 功能特点

- **六大材质详解**：大理石、花岗岩、瓷砖、实木、复合材料、水泥/水磨石
- **直观比较**：价格、耐用性、防滑性、维护难度全面对比
- **选择指南**：分步骤教你如何根据预算、环境、风格做选择
- **响应式设计**：在手机、平板、电脑上都能完美显示
- **交互体验**：平滑滚动、悬停效果、统计图表动画

## 网站结构

```
stair-treads-website/
├── index.html      # 主页面
├── style.css       # 样式表
├── script.js       # 交互脚本
└── README.md       # 项目说明
```

## 部署到 GitHub Pages

### 方法一：通过 GitHub 网页界面（最简单）

1. 访问 [GitHub](https://github.com) 并登录
2. 点击右上角 "+" → "New repository"
3. 填写仓库信息：
   - Repository name: `stair-treads-website` (或自定义名称)
   - Description: `楼梯踏步石材质比较网站`
   - 选择 Public（公开）
   - 勾选 "Add a README file"（可选）
4. 点击 "Create repository"
5. 在仓库页面点击 "Add file" → "Upload files"
6. 将本地的四个文件拖拽到上传区域：
   - index.html
   - style.css  
   - script.js
   - README.md
7. 点击 "Commit changes"
8. 进入仓库 Settings → Pages
9. 在 "Build and deployment" 部分：
   - Source: 选择 "Deploy from a branch"
   - Branch: 选择 `main` 分支，文件夹选择 `/` (root)
10. 点击 "Save"
11. 等待几分钟，访问 `https://[你的用户名].github.io/[仓库名]/`

### 方法二：使用 Git 命令行

```bash
# 1. 安装 Git（如果未安装）
# Ubuntu/Debian: sudo apt install git
# macOS: brew install git

# 2. 初始化 Git 仓库
cd stair-treads-website
git init
git add .
git commit -m "Initial commit: 楼梯踏步石材质网站"

# 3. 在 GitHub 创建新仓库（不要初始化 README）
# 复制仓库的 HTTPS 或 SSH URL

# 4. 添加远程仓库并推送
git remote add origin https://github.com/你的用户名/仓库名.git
git branch -M main
git push -u origin main

# 5. 开启 GitHub Pages
# 访问仓库 Settings → Pages，按照方法一的步骤9-10操作
```

### 方法三：使用 GitHub CLI（如果已安装）

```bash
# 1. 安装 GitHub CLI
# Ubuntu/Debian: sudo apt install gh
# macOS: brew install gh

# 2. 登录 GitHub
gh auth login

# 3. 创建仓库并推送
cd stair-treads-website
gh repo create stair-treads-website --public --source=. --remote=origin --push
```

## 自定义修改

### 替换图片
当前使用占位符，建议替换为真实图片：

1. 访问免费图库：
   - [Unsplash](https://unsplash.com)：搜索 "marble staircase"、"wooden stairs" 等
   - [Pexels](https://pexels.com)：搜索 "tile steps"、"concrete stairs" 等

2. 替换方法：
   在 `index.html` 中查找：
   ```html
   <div class="material-image" style="background-color: #f0f0f0; ...">
     大理石楼梯图片（待加载）
   </div>
   ```
   替换为：
   ```html
   <img src="你的图片URL.jpg" alt="大理石楼梯" class="material-image">
   ```

### 修改内容
- 编辑 `index.html`：修改文字内容
- 编辑 `style.css`：调整颜色、字体、布局
- 编辑 `script.js`：修改交互效果

## 技术细节

- **纯前端**：HTML5、CSS3、JavaScript（ES6）
- **无依赖**：无需任何框架或库
- **兼容性**：Chrome、Firefox、Safari、Edge 等现代浏览器
- **文件大小**：总计约 45KB
- **性能优化**：图片懒加载（待实现）、CSS 压缩

## 许可证

本项目采用 MIT 许可证。图片请遵循相应图库的许可协议。

## 更新记录

- 2026-03-02：初始版本创建
  - 六大材质详细介绍
  - 响应式设计
  - 交互式比较图表
  - 移动端优化

## 联系

如有问题或建议，请在 GitHub 仓库提交 Issue 或 Pull Request。