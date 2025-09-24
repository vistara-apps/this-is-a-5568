import React from 'react';
import { Check, Clock, AlertCircle } from 'lucide-react';

const UtilityTag = ({ type, children, variant = 'verified' }) => {
  const variants = {
    verified: {
      bg: 'bg-green-500/20',
      text: 'text-green-400',
      border: 'border-green-500/30',
      icon: Check,
    },
    unverified: {
      bg: 'bg-red-500/20',
      text: 'text-red-400',
      border: 'border-red-500/30',
      icon: AlertCircle,
    },
    pending: {
      bg: 'bg-yellow-500/20',
      text: 'text-yellow-400',
      border: 'border-yellow-500/30',
      icon: Clock,
    },
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border ${config.bg} ${config.text} ${config.border}`}>
      <Icon className="w-3 h-3 mr-1" />
      {children}
    </span>
  );
};

export default UtilityTag;