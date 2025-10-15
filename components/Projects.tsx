import Image from 'next/image';

export default function Projects() {
  const projects = [
    {
      title: '企业官网开发',
      description: '为某制造企业开发的响应式官网，包含产品展示、新闻发布、在线咨询等功能',
      image: '/project1.jpg',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      link: '#'
    },
    {
      title: '电商平台',
      description: '完整的B2C电商平台，包含商品管理、订单处理、支付集成、用户系统等',
      image: '/project2.jpg',
      tags: ['React', 'Node.js', 'MongoDB', '微信支付'],
      link: '#'
    },
    {
      title: '仓储管理系统',
      description: '为物流公司开发的仓储管理系统，实现库存管理、出入库记录、数据报表等功能',
      image: '/project3.jpg',
      tags: ['Vue.js', 'Spring Boot', 'MySQL'],
      link: '#'
    },
    {
      title: '客户关系管理系统',
      description: '定制化的CRM系统，帮助企业管理客户信息、销售跟进、业绩统计等',
      image: '/project4.jpg',
      tags: ['React', 'Express', 'PostgreSQL'],
      link: '#'
    },
    {
      title: '在线教育平台',
      description: '包含课程管理、在线直播、作业提交、学习进度跟踪等功能的教育平台',
      image: '/project5.jpg',
      tags: ['Next.js', 'WebRTC', 'Redis'],
      link: '#'
    },
    {
      title: '预约管理小程序',
      description: '为美容行业开发的微信小程序，实现在线预约、会员管理、营销活动等功能',
      image: '/project6.jpg',
      tags: ['微信小程序', 'Node.js', 'MySQL'],
      link: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            项目展示
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            以下是我完成的部分项目案例
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition group"
            >
              <div className="relative h-48 bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                <div className="text-6xl opacity-50">📱</div>
                {/* 在实际项目中，您可以替换为真实的项目截图 */}
                {/* <Image src={project.image} alt={project.title} fill className="object-cover" /> */}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline"
                >
                  查看详情
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
