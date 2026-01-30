import React, { useState } from 'react';
import './Button3D.css';

export const Button3D = ({ 
  orientation = 'front',
  children = 'PUSH',
  className = '',
  ...props 
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  if (orientation === 'mounted') {
    return (
      <div 
        className={`alarm-mounted-container ${className}`}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
      >
        <div className="alarm-mounted-cylinder">
          <button
            className={`alarm-btn-mounted ${isPressed ? 'pressed' : ''}`}
            onMouseDown={() => setIsPressed(true)}
            data-testid={`button3d-${orientation}`}
            {...props}
          >
            {children}
          </button>
          <div className={`alarm-mounted-body ${isPressed ? 'pressed' : ''}`} />
          <div className="alarm-mounted-base-ellipse" />
        </div>
        <div className="alarm-mounted-cube">
          <div className="alarm-mounted-cube-top" />
          <div className="alarm-mounted-cube-bottom" />
          <div className="alarm-mounted-cube-left" />
        </div>
      </div>
    );
  }

  const getBaseClass = () => {
    switch (orientation) {
      case 'front': return 'alarm-base-front';
      case 'perspective': return 'alarm-base-perspective';
      case 'isometric': return 'alarm-base-isometric';
      default: return 'alarm-base-front';
    }
  };

  const getBtnClass = () => {
    switch (orientation) {
      case 'front': return 'alarm-btn-front';
      case 'perspective': return 'alarm-btn-perspective';
      case 'isometric': return 'alarm-btn-isometric';
      default: return 'alarm-btn-front';
    }
  };

  const renderDepth = () => {
    if (orientation === 'front') {
      return <div className="depth" />;
    }
    return (
      <>
        <div className="depth-bottom" />
        <div className="depth-right" />
      </>
    );
  };

  return (
    <div className={`${getBaseClass()} ${className}`}>
      {renderDepth()}
      <button
        className={`${getBtnClass()} ${isHovered ? 'hovered' : ''} ${isPressed ? 'pressed' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        data-testid={`button3d-${orientation}`}
        {...props}
      >
        {children}
      </button>
    </div>
  );
};

export default Button3D;
