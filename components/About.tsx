export default function About() {
  const skills = [
    { name: '前端开发', technologies: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'] },
    { name: '后端开发', technologies: ['Node.js', 'Express', 'Spring Boot', 'Python'] },
    { name: '数据库', technologies: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
    { name: '移动端', technologies: ['微信小程序', 'React Native', '响应式设计'] },
    { name: '部署运维', technologies: ['Docker', 'Vercel', '阿里云', 'Nginx'] },
    { name: '其他工具', technologies: ['Git', 'Linux', 'CI/CD', 'RESTful API'] }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            关于我
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            专业的全栈开发工程师，致力于为企业提供优质的软件解决方案
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-9xl">👨‍💻</div>
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              我能为您的企业做什么？
            </h3>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
                <span>根据您的业务需求，提供专业的技术咨询和解决方案</span>
              </p>
              <p className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
                <span>从零开始开发符合您需求的定制化软件系统</span>
              </p>
              <p className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
                <span>对现有系统进行优化升级，提升性能和用户体验</span>
              </p>
              <p className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
                <span>提供长期的技术支持和系统维护服务</span>
              </p>
              <p className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
                <span>灵活的合作方式，可按项目或按时间计费</span>
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            技术栈
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl"
              >
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {skill.name}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skill.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 text-sm rounded-lg shadow"
                    >
                      {tech}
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
