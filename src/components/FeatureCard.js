import React from 'react';
import Card from './Card';

const FeatureCard = ({ title, description, icon, iconBackground = 'bg-primary-500' }) => {
  return (
    <Card hover className="h-full">
      <div className="flex flex-col h-full">
        <div className={`${iconBackground} text-white p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-4`}>
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">{title}</h3>
        <p className="text-neutral-600 dark:text-neutral-300 flex-grow">{description}</p>
      </div>
    </Card>
  );
};

export default FeatureCard;

