import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const NotFoundPage = () => {
  useEffect(() => {
    // Set page title
    document.title = 'App Development Guide - Page Not Found';
  }, []);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <div className="text-6xl font-extrabold text-primary-600 dark:text-primary-500 mb-4">404</div>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Page Not Found</h1>
        <p className="text-neutral-600 dark:text-neutral-300 mb-8">
          Sorry, we couldn't find the page you're looking for.
        </p>
        <div className="flex justify-center">
          <Button to="/" variant="primary" size="lg">
            Go back home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;

