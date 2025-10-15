export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl">
          {/* 小标签 */}
          <div className="inline-block mb-6 px-4 py-2 bg-gray-100 dark:bg-gray-900 rounded-full">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">全栈开发工程师</span>
          </div>

          {/* 主标题 - Behance风格大标题 */}
          <h1 className="text-6xl md:text-8xl font-bold text-gray-900 dark:text-white mb-8 leading-tight">
            为企业打造<br/>
            <span className="text-gray-400 dark:text-gray-600">数字化解决方案</span>
          </h1>

          {/* 副标题 */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl leading-relaxed">
            专注于网站开发、企业系统和移动应用。
            用代码实现您的商业愿景，用设计提升用户体验。
          </p>

          {/* CTA按钮 - 更简洁 */}
          <div className="flex flex-col sm:flex-row gap-4 mb-20">
            <a
              href="#projects"
              className="group px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full hover:scale-105 transition-transform font-medium text-lg inline-flex items-center justify-center"
            >
              查看作品
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white rounded-full hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition font-medium text-lg inline-flex items-center justify-center"
            >
              开始合作
            </a>
          </div>

          {/* 统计数据 - 更简洁的展示 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-12 border-t border-gray-200 dark:border-gray-800">
            <div>
              <div className="text-5xl font-bold text-gray-900 dark:text-white mb-2">5+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider">年经验</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-gray-900 dark:text-white mb-2">30+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider">项目</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-gray-900 dark:text-white mb-2">20+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider">客户</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-gray-900 dark:text-white mb-2">98%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider">满意度</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
