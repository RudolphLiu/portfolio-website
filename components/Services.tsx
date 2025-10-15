export default function Services() {
  const services = [
    {
      title: '网站开发',
      description: '企业官网、电商平台、内容管理系统等各类网站开发',
      icon: '🌐',
      features: ['响应式设计', 'SEO优化', '高性能', '易于维护']
    },
    {
      title: '企业管理系统',
      description: 'CRM、ERP、OA等企业内部管理系统定制开发',
      icon: '💼',
      features: ['流程自动化', '数据分析', '权限管理', '移动端支持']
    },
    {
      title: '小程序开发',
      description: '微信小程序、支付宝小程序等移动端应用开发',
      icon: '📱',
      features: ['原生体验', '快速开发', '多平台支持', '数据同步']
    },
    {
      title: '系统维护与升级',
      description: '现有系统的维护、优化和功能升级服务',
      icon: '🔧',
      features: ['bug修复', '性能优化', '功能扩展', '技术支持']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            服务内容
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            为您的企业提供全方位的软件开发解决方案
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-xl shadow-lg hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-600 dark:text-gray-400">
                    <svg className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
