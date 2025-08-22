import React from 'react';

const Card = ({
  children,
  className = '',
  padding = 'default',
  shadow = 'default',
  rounded = 'default',
  hover = false,
  ...props
}) => {
  // Padding classes
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    default: 'p-6',
    lg: 'p-8',
  };

  // Shadow classes
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    default: 'shadow-soft',
    lg: 'shadow-lg',
  };

  // Rounded classes
  const roundedClasses = {
    none: 'rounded-none',
    sm: 'rounded',
    default: 'rounded-xl',
    lg: 'rounded-2xl',
  };

  // Hover classes
  const hoverClasses = hover
    ? 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1'
    : '';

  // Combine classes
  const classes = `bg-white dark:bg-neutral-800 ${paddingClasses[padding]} ${shadowClasses[shadow]} ${roundedClasses[rounded]} ${hoverClasses} ${className}`;

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;

