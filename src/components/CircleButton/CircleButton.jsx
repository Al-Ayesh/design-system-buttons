import React from 'react';
import './CircleButton.css';

export const CircleButton = ({ 
  variant = 'primary', 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <button
      className={`circle-button ${variant} ${className}`}
      data-testid={`circle-button-${variant}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default CircleButton;
