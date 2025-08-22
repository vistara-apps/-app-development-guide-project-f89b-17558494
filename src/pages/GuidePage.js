import React, { useEffect } from 'react';
import GuideSection from '../components/GuideSection';
import CodeBlock from '../components/CodeBlock';
import Card from '../components/Card';

const GuidePage = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    // Set page title
    document.title = 'App Development Guide - UI/UX Guide';
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white sm:text-4xl mb-6">
          App Development Guide
        </h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-12">
          A comprehensive guide to building modern web applications with best practices for UI/UX design, performance optimization, and accessibility.
        </p>

        <div className="space-y-12">
          {/* Responsive Design Section */}
          <GuideSection title="Responsive Design" defaultOpen={true}>
            <p className="mb-4 text-neutral-700 dark:text-neutral-300">
              Responsive design ensures your application looks and works well on all devices, from mobile phones to desktop computers.
            </p>
            
            <h4 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">Key Principles:</h4>
            <ul className="list-disc pl-6 mb-4 text-neutral-700 dark:text-neutral-300 space-y-2">
              <li>Use relative units (%, em, rem) instead of fixed pixels</li>
              <li>Implement flexible grid layouts</li>
              <li>Use media queries to adapt to different screen sizes</li>
              <li>Test on multiple devices and screen sizes</li>
            </ul>

            <h4 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">Example with Tailwind CSS:</h4>
            <CodeBlock language="jsx">
{`// Responsive grid layout
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div className="p-4 bg-white rounded shadow">Item 1</div>
  <div className="p-4 bg-white rounded shadow">Item 2</div>
  <div className="p-4 bg-white rounded shadow">Item 3</div>
</div>`}
            </CodeBlock>
          </GuideSection>

          {/* Accessibility Section */}
          <GuideSection title="Accessibility">
            <p className="mb-4 text-neutral-700 dark:text-neutral-300">
              Accessibility ensures your application can be used by everyone, including people with disabilities.
            </p>
            
            <h4 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">Key Principles:</h4>
            <ul className="list-disc pl-6 mb-4 text-neutral-700 dark:text-neutral-300 space-y-2">
              <li>Use semantic HTML elements</li>
              <li>Provide alternative text for images</li>
              <li>Ensure sufficient color contrast</li>
              <li>Make sure your site is keyboard navigable</li>
              <li>Use ARIA attributes when necessary</li>
            </ul>

            <h4 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">Example:</h4>
            <CodeBlock language="jsx">
{`// Accessible button with keyboard support
<button 
  className="px-4 py-2 bg-blue-600 text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
  aria-label="Submit form"
  onClick={handleSubmit}
>
  Submit
</button>`}
            </CodeBlock>
          </GuideSection>

          {/* Performance Optimization */}
          <GuideSection title="Performance Optimization">
            <p className="mb-4 text-neutral-700 dark:text-neutral-300">
              Performance optimization ensures your application loads quickly and runs smoothly, providing a better user experience.
            </p>
            
            <h4 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">Key Principles:</h4>
            <ul className="list-disc pl-6 mb-4 text-neutral-700 dark:text-neutral-300 space-y-2">
              <li>Minimize HTTP requests</li>
              <li>Optimize and compress images</li>
              <li>Use code splitting to reduce initial load time</li>
              <li>Implement lazy loading for images and components</li>
              <li>Use memoization to prevent unnecessary re-renders</li>
            </ul>

            <h4 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">Example:</h4>
            <CodeBlock language="jsx">
{`// Lazy loading components
import React, { lazy, Suspense } from 'react';

// Lazy load the component
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <HeavyComponent />
      </Suspense>
    </div>
  );
}`}
            </CodeBlock>
          </GuideSection>

          {/* Dark Mode */}
          <GuideSection title="Dark Mode">
            <p className="mb-4 text-neutral-700 dark:text-neutral-300">
              Dark mode reduces eye strain in low-light conditions and saves battery life on OLED screens.
            </p>
            
            <h4 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">Key Principles:</h4>
            <ul className="list-disc pl-6 mb-4 text-neutral-700 dark:text-neutral-300 space-y-2">
              <li>Use a CSS variables or a theming system</li>
              <li>Respect user's system preferences</li>
              <li>Provide a toggle to switch between modes</li>
              <li>Test color contrast in both modes</li>
            </ul>

            <h4 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">Example with Tailwind CSS:</h4>
            <CodeBlock language="jsx">
{`// Dark mode toggle component
import { useTheme } from '../context/ThemeContext';

function DarkModeToggle() {
  const { darkMode, toggleTheme } = useTheme();
  
  return (
    <button 
      onClick={toggleTheme}
      className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
    >
      {darkMode ? (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
        </svg>
      ) : (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      )}
    </button>
  );
}`}
            </CodeBlock>
          </GuideSection>

          {/* Animation and Transitions */}
          <GuideSection title="Animation and Transitions">
            <p className="mb-4 text-neutral-700 dark:text-neutral-300">
              Subtle animations and transitions can enhance user experience by providing visual feedback and making interfaces feel more responsive.
            </p>
            
            <h4 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">Key Principles:</h4>
            <ul className="list-disc pl-6 mb-4 text-neutral-700 dark:text-neutral-300 space-y-2">
              <li>Keep animations subtle and purposeful</li>
              <li>Use transitions for state changes</li>
              <li>Consider users who prefer reduced motion</li>
              <li>Optimize animations for performance</li>
            </ul>

            <h4 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">Example with CSS:</h4>
            <CodeBlock language="css">
{`/* Button hover transition */
.button {
  background-color: #3b82f6;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  transition: all 0.2s ease-in-out;
}

.button:hover {
  background-color: #2563eb;
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

/* Respect user preferences */
@media (prefers-reduced-motion: reduce) {
  .button {
    transition: none;
  }
  
  .button:hover {
    transform: none;
  }
}`}
            </CodeBlock>
          </GuideSection>
        </div>

        {/* Resources Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">Additional Resources</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card hover>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">UI/UX Design</h3>
              <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 space-y-1">
                <li><a href="https://material.io/design" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">Material Design</a></li>
                <li><a href="https://www.figma.com/community" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">Figma Community</a></li>
                <li><a href="https://www.smashingmagazine.com/category/ux" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">Smashing Magazine UX Articles</a></li>
              </ul>
            </Card>
            
            <Card hover>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Development Tools</h3>
              <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 space-y-1">
                <li><a href="https://tailwindcss.com" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">Tailwind CSS</a></li>
                <li><a href="https://reactjs.org" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">React</a></li>
                <li><a href="https://storybook.js.org" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">Storybook</a></li>
              </ul>
            </Card>
            
            <Card hover>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Accessibility</h3>
              <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 space-y-1">
                <li><a href="https://www.w3.org/WAI/standards-guidelines/wcag/" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">WCAG Guidelines</a></li>
                <li><a href="https://webaim.org" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">WebAIM</a></li>
                <li><a href="https://www.a11yproject.com" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">The A11Y Project</a></li>
              </ul>
            </Card>
            
            <Card hover>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Performance</h3>
              <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 space-y-1">
                <li><a href="https://web.dev/measure/" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">Web.dev Measure</a></li>
                <li><a href="https://developers.google.com/web/tools/lighthouse" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">Lighthouse</a></li>
                <li><a href="https://www.webpagetest.org" className="text-primary-600 dark:text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">WebPageTest</a></li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidePage;

