import React from 'react';
import './RectButton.css';

export const RectButton = ({ 
  variant = 'service', 
  size = 'default',
  children, 
  className = '',
  ...props 
}) => {
  return (
    <button
      className={`rect-button ${variant} ${size} ${className}`}
      data-testid={`rect-button-${variant}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default RectButton;
