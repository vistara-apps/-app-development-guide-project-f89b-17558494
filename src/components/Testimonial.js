import React from 'react';

const Testimonial = () => {
  return (
    <section className="py-12 bg-white dark:bg-neutral-900 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          <blockquote className="mt-10">
            <div className="max-w-3xl mx-auto text-center text-2xl leading-9 font-medium text-neutral-900 dark:text-white">
              <p>
                &ldquo;Following modern UI/UX principles has transformed our application. User engagement increased by 40% and our conversion rate doubled within just three months.&rdquo;
              </p>
            </div>
            <footer className="mt-8">
              <div className="md:flex md:items-center md:justify-center">
                <div className="md:flex-shrink-0">
                  <div className="inline-flex rounded-full border-2 border-white">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-xl">
                      JD
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-center md:mt-0 md:ml-4 md:flex md:items-center">
                  <div className="text-base font-medium text-neutral-900 dark:text-white">Jane Doe</div>

                  <svg className="hidden md:block mx-1 h-5 w-5 text-primary-600 dark:text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M11 0h3L9 20H6l5-20z" />
                  </svg>

                  <div className="text-base font-medium text-neutral-500 dark:text-neutral-400">CTO, TechCorp</div>
                </div>
              </div>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

