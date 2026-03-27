import React from 'react';

const Input = ({ 
  icon: Icon, 
  name, 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  required = false, 
  className = '',
  ...props 
}) => {
  return (
    <div className="input-wrapper">
      {Icon && (
        <div className="input-icon">
          <Icon size={18} />
        </div>
      )}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={`${Icon ? 'input-with-icon' : ''} ${className}`}
        {...props}
      />
      {children}
    </div>
  );
};

export default Input;
