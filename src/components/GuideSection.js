import React, { useState } from 'react';
import Card from './Card';

const GuideSection = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Card className="mb-6">
      <div className="cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">{title}</h3>
          <button
            className="text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-white focus:outline-none"
            aria-expanded={isOpen}
          >
            <span className="sr-only">{isOpen ? 'Collapse' : 'Expand'}</span>
            <svg
              className={`h-6 w-6 transform ${isOpen ? 'rotate-180' : 'rotate-0'} transition-transform duration-200`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
      <div
        className={`mt-4 transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {children}
      </div>
    </Card>
  );
};

export default GuideSection;

