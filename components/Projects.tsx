export default function Projects() {
  const projects = [
    {
      title: '智慧零售电商平台',
      category: '电商 · 全栈开发',
      description: '为连锁零售企业打造的新零售平台，集成线上商城、库存管理、会员系统和数据分析',
      tags: ['Next.js', 'Node.js', 'PostgreSQL', '微信支付'],
      color: 'from-blue-500 to-cyan-500',
      year: '2024'
    },
    {
      title: '企业数字化管理系统',
      category: '企业服务 · SaaS',
      description: '一站式企业管理解决方案，涵盖CRM、项目管理、财务管理和人力资源模块',
      tags: ['React', 'Spring Boot', 'MySQL', 'Redis'],
      color: 'from-purple-500 to-pink-500',
      year: '2024'
    },
    {
      title: '在线教育学习平台',
      category: '教育 · 直播互动',
      description: '支持直播授课、录播回放、在线作业和智能题库的综合教育平台',
      tags: ['Vue.js', 'WebRTC', 'MongoDB', 'FFmpeg'],
      color: 'from-orange-500 to-red-500',
      year: '2023'
    },
    {
      title: '智能物流管理系统',
      category: '物流 · 企业应用',
      description: '包含仓储管理、运输调度、实时追踪和数据可视化的智能物流解决方案',
      tags: ['Angular', 'Python', 'Django', 'PostgreSQL'],
      color: 'from-green-500 to-teal-500',
      year: '2023'
    },
    {
      title: '健康医疗预约平台',
      category: '医疗 · 移动应用',
      description: '为医疗机构开发的在线预约挂号、电子病历管理和健康咨询平台',
      tags: ['React Native', 'Express', 'MongoDB'],
      color: 'from-indigo-500 to-blue-500',
      year: '2023'
    },
    {
      title: '社交媒体管理工具',
      category: 'SaaS · 营销工具',
      description: '帮助企业统一管理多个社交媒体账号，支持内容发布、数据分析和客户互动',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'Redis'],
      color: 'from-pink-500 to-rose-500',
      year: '2024'
    }
  ];

  return (
    <section id="projects" className="py-32 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题区域 - Behance风格 */}
        <div className="mb-20">
          <p className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-500 mb-4">精选作品</p>
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            项目案例
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
            每个项目都是独特的挑战，我致力于将创意转化为高质量的数字产品
          </p>
        </div>

        {/* 项目网格 - 类似Behance的卡片布局 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              {/* 项目图片区域 */}
              <div className={`relative h-80 md:h-96 bg-gradient-to-br ${project.color} rounded-2xl overflow-hidden mb-6 transition-transform duration-500 group-hover:scale-[1.02]`}>
                {/* 渐变遮罩 */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>

                {/* 悬浮信息 */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="text-center text-white">
                    <p className="text-sm mb-2 opacity-80">点击查看详情</p>
                    <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>

                {/* 年份标签 */}
                <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-white text-sm font-medium">{project.year}</span>
                </div>
              </div>

              {/* 项目信息 */}
              <div className="space-y-3">
                <p className="text-sm text-gray-500 dark:text-gray-500 uppercase tracking-wider">
                  {project.category}
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                {/* 技术标签 */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 text-sm rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 查看更多 */}
        <div className="mt-20 text-center">
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white rounded-full hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition font-medium"
          >
            查看更多项目
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
