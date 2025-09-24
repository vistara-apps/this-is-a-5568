import React from 'react';

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const baseClasses = 'rounded-lg border transition-all duration-300';
  
  const variants = {
    default: 'bg-dark-surface border-white/10 shadow-dark-card hover:shadow-lg hover:border-white/20',
    project: 'bg-dark-surface border-white/10 shadow-dark-card hover:shadow-lg hover:border-accent/50 hover:scale-[1.02] cursor-pointer',
    collection: 'bg-dark-surface border-white/10 shadow-dark-card hover:shadow-lg hover:border-white/30',
    portfolioItem: 'bg-dark-surface border-white/10 shadow-dark-card hover:border-accent/30',
  };

  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;