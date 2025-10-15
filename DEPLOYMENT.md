# 部署指南

## 快速部署到 Vercel

### 前提条件
- GitHub 账号
- Vercel 账号（可以用 GitHub 账号登录）

### 部署步骤

#### 1. 将项目上传到 GitHub

```bash
# 初始化 Git 仓库（如果还没有）
git init

# 添加所有文件
git add .

# 创建第一次提交
git commit -m "Initial commit: Portfolio website"

# 在 GitHub 上创建新仓库后，添加远程仓库
git remote add origin https://github.com/你的用户名/你的仓库名.git

# 推送到 GitHub
git push -u origin main
```

#### 2. 在 Vercel 上部署

**方式一：通过 Vercel 网站部署（推荐）**

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Sign Up" 或 "Log In"，使用 GitHub 账号登录
3. 点击 "Add New..." → "Project"
4. 选择您刚才上传的 GitHub 仓库
5. Vercel 会自动检测到这是一个 Next.js 项目
6. 点击 "Deploy" 开始部署
7. 等待几分钟，部署完成后您会得到一个网址

**方式二：使用 Vercel CLI**

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel

# 部署到生产环境
vercel --prod
```

#### 3. 配置自定义域名（可选）

1. 在 Vercel 项目设置中
2. 找到 "Domains" 选项
3. 添加您的自定义域名
4. 按照提示配置 DNS 记录

## 环境变量配置

如果您需要添加环境变量（如邮件服务 API Key），可以在 Vercel 项目设置中配置：

1. 进入项目设置 → "Environment Variables"
2. 添加所需的环境变量
3. 重新部署项目

## 后续更新

每次推送代码到 GitHub main 分支，Vercel 会自动重新部署：

```bash
git add .
git commit -m "更新内容描述"
git push
```

## 自定义内容检查清单

在部署之前，请确保您已经自定义了以下内容：

- [ ] 修改 `components/Hero.tsx` 中的个人介绍和统计数据
- [ ] 更新 `components/About.tsx` 中的技能栈和个人简介
- [ ] 在 `components/Projects.tsx` 中添加真实的项目案例
- [ ] 修改 `components/Contact.tsx` 中的联系方式
- [ ] 更新 `app/layout.tsx` 中的网站标题和描述
- [ ] 添加项目截图到 `public` 文件夹
- [ ] 更新 `components/Footer.tsx` 中的社交媒体链接

## 性能优化建议

1. **图片优化**：使用 Next.js 的 Image 组件，将图片放在 `public` 文件夹
2. **SEO 优化**：在 `app/layout.tsx` 中添加更多元数据
3. **分析工具**：集成 Google Analytics 或 Vercel Analytics
4. **表单服务**：集成 Formspree、EmailJS 或 SendGrid 处理联系表单

## 常见问题

**Q: 部署后样式不正常？**
A: 检查 Tailwind CSS 配置是否正确，确保 `globals.css` 被正确导入。

**Q: 如何更新网站内容？**
A: 修改对应的组件文件，然后推送到 GitHub，Vercel 会自动重新部署。

**Q: 可以使用其他部署平台吗？**
A: 可以，Next.js 也支持部署到 Netlify、AWS、Cloudflare Pages 等平台。

## 技术支持

如遇问题，可以查看：
- [Next.js 文档](https://nextjs.org/docs)
- [Vercel 文档](https://vercel.com/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
