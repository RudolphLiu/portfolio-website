export default function About() {
  const skills = [
    {
      category: '前端技术',
      items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Redux']
    },
    {
      category: '后端技术',
      items: ['Node.js', 'Express', 'Spring Boot', 'Python', 'Django', 'GraphQL']
    },
    {
      category: '数据库',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma']
    },
    {
      category: '移动开发',
      items: ['React Native', '微信小程序', 'Flutter', 'PWA']
    },
    {
      category: '开发工具',
      items: ['Git', 'Docker', 'CI/CD', 'AWS', 'Vercel', 'Linux']
    },
    {
      category: '设计工具',
      items: ['Figma', 'Sketch', 'Adobe XD', 'Photoshop']
    }
  ];

  return (
    <section id="about" className="py-32 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题 */}
        <div className="mb-20">
          <p className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-500 mb-4">关于我</p>
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            专注品质<br/>
            <span className="text-gray-400 dark:text-gray-600">热爱创新</span>
          </h2>
        </div>

        {/* 简介 */}
        <div className="grid md:grid-cols-2 gap-16 mb-32">
          <div className="space-y-6">
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
              我是一名热衷于创造优质数字产品的全栈开发工程师，拥有 5 年以上的开发经验。
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              专注于将复杂的业务需求转化为简洁、高效、易用的软件解决方案。
              我相信好的代码不仅要运行良好，更要易于维护和扩展。
            </p>
          </div>
          <div className="space-y-6">
            <div className="border-l-2 border-gray-900 dark:border-white pl-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                我的优势
              </h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start">
                  <span className="mr-3">→</span>
                  <span>全栈开发能力，从前端到后端一站式解决</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">→</span>
                  <span>注重代码质量和性能优化</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">→</span>
                  <span>丰富的企业项目经验</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">→</span>
                  <span>良好的沟通能力和项目管理经验</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 技术栈 */}
        <div>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12">
            技术能力
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                  {skill.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
