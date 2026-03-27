import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

const Alert = ({ 
  children, 
  type = 'error', 
  className = '',
  ...props 
}) => {
  const Icon = type === 'error' ? AlertCircle : CheckCircle;
  const variantClass = type === 'error' ? 'alert-error' : 'alert-success';
  
  return (
    <div className={`alert ${variantClass} ${className}`} {...props}>
      <Icon size={16} />
      {children}
    </div>
  );
};

export default Alert;
