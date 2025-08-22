import React from 'react';
import Button from './Button';

const CallToAction = () => {
  return (
    <section className="bg-primary-700 dark:bg-primary-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          <span className="block">Ready to improve your app?</span>
          <span className="block text-primary-300">Start implementing these UI/UX principles today.</span>
        </h2>
        <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
          <div className="inline-flex rounded-md shadow">
            <Button
              to="/guide"
              variant="outline"
              className="bg-white text-primary-700 hover:bg-primary-50"
              size="lg"
            >
              Get started
            </Button>
          </div>
          <div className="ml-3 inline-flex rounded-md shadow">
            <Button
              href="https://github.com/vistara-apps"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="bg-primary-600 hover:bg-primary-500"
              size="lg"
            >
              View on GitHub
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

