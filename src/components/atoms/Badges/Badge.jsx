import React from 'react'

const Badge = React.memo(({ children, variant = 'default' }) => (
  <span className={`badge badge--${variant}`}>
    {children}
  </span>
))

Badge.displayName = 'Badge'
export default Badge