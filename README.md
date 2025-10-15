# 个人作品展示网站

这是一个专业的个人作品展示网站，使用 Next.js 和 Tailwind CSS 构建，用于向潜在客户展示您的项目和服务。

## 功能特点

- 响应式设计，支持所有设备
- 现代化的 UI/UX 设计
- 暗色模式支持
- 平滑滚动效果
- 项目展示区域
- 服务内容介绍
- 联系表单

## 技术栈

- **框架**: Next.js 15
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **部署**: Vercel

## 本地开发

1. 安装依赖：

```bash
npm install
```

2. 启动开发服务器：

```bash
npm run dev
```

3. 在浏览器中打开 [http://localhost:3000](http://localhost:3000)

## 自定义内容

### 修改个人信息

编辑以下文件来自定义您的内容：

- `components/Hero.tsx` - 首页横幅和统计数据
- `components/About.tsx` - 关于我和技能栈
- `components/Services.tsx` - 服务内容
- `components/Projects.tsx` - 项目展示
- `components/Contact.tsx` - 联系方式
- `app/layout.tsx` - 网站元数据（标题、描述）

### 添加项目图片

将您的项目截图放在 `public` 文件夹中，然后在 `components/Projects.tsx` 中更新图片路径。

## 部署到 Vercel

### 方式一：通过 Vercel 控制台

1. 将代码推送到 GitHub 仓库
2. 访问 [Vercel](https://vercel.com)
3. 点击 "Import Project"
4. 选择您的 GitHub 仓库
5. 点击 "Deploy"

### 方式二：使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel
```

部署完成后，您将获得一个永久的网址，可以分享给潜在客户。

## 项目结构

```
portfolio-website/
├── app/
│   ├── layout.tsx      # 根布局
│   ├── page.tsx        # 主页
│   └── globals.css     # 全局样式
├── components/
│   ├── Navbar.tsx      # 导航栏
│   ├── Hero.tsx        # 首页横幅
│   ├── About.tsx       # 关于部分
│   ├── Services.tsx    # 服务部分
│   ├── Projects.tsx    # 项目展示
│   ├── Contact.tsx     # 联系表单
│   └── Footer.tsx      # 页脚
└── public/             # 静态资源
```

## 后续优化建议

1. 添加真实的项目截图
2. 集成表单提交服务（如 Formspree、EmailJS）
3. 添加 Google Analytics 进行访问统计
4. 优化 SEO（添加更多元标签）
5. 添加项目详情页面
6. 集成博客功能（可选）

## License

MIT
