import React from 'react'

const Button = React.memo(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  disabled,
  type = 'button',
  ...props 
}) => (
  <button
    type={type}
    className={`btn btn--${variant} btn--${size}`}
    onClick={onClick}
    disabled={disabled}
    {...props}
  >
    {children}
  </button>
))

Button.displayName = 'Button'
export default Button