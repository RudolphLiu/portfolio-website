export default function Services() {
  const services = [
    {
      number: '01',
      title: '网站与应用开发',
      description: '从概念到上线，打造高性能的网站和 Web 应用。采用现代化技术栈，确保快速、安全、可扩展。',
      highlights: ['响应式设计', 'SEO 优化', '性能优先', 'PWA 支持']
    },
    {
      number: '02',
      title: '企业数字化解决方案',
      description: '为企业量身定制管理系统，包括 CRM、ERP、OA 等，提升运营效率，实现数据驱动决策。',
      highlights: ['流程自动化', '数据可视化', '权限管理', '云端部署']
    },
    {
      number: '03',
      title: '移动端开发',
      description: '开发跨平台移动应用和小程序，提供原生体验，快速触达用户，实现业务增长。',
      highlights: ['跨平台', '原生性能', '离线支持', '快速迭代']
    },
    {
      number: '04',
      title: '技术咨询与维护',
      description: '提供技术选型建议、代码审查、性能优化和长期维护服务，保障系统稳定运行。',
      highlights: ['架构设计', '性能优化', '安全加固', '持续支持']
    }
  ];

  return (
    <section id="services" className="py-32 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题 */}
        <div className="mb-20">
          <p className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-500 mb-4">我的服务</p>
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            专业服务
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
            提供从需求分析到上线部署的全流程服务，助力您的业务数字化转型
          </p>
        </div>

        {/* 服务列表 - 极简风格 */}
        <div className="space-y-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group border-b border-gray-200 dark:border-gray-800 pb-12 last:border-0"
            >
              <div className="grid md:grid-cols-12 gap-8 items-start">
                {/* 编号 */}
                <div className="md:col-span-2">
                  <span className="text-6xl md:text-7xl font-bold text-gray-200 dark:text-gray-800 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                    {service.number}
                  </span>
                </div>

                {/* 内容 */}
                <div className="md:col-span-10 space-y-4">
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
                    {service.description}
                  </p>

                  {/* 亮点 */}
                  <div className="flex flex-wrap gap-3 pt-4">
                    {service.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-6">想了解更多服务详情？</p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full hover:scale-105 transition-transform font-medium"
          >
            联系咨询
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
