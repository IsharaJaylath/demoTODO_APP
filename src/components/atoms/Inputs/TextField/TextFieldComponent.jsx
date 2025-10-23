import React from 'react'

const Input = ({ value, onChange, placeholder, name }) => (
  <input
    type="text"
    name={name}
    value={value || ''}
    onChange={onChange}
    placeholder={placeholder}
    className="input"
    style={{
      width: '100%',
      padding: '10px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      fontSize: '16px'
    }}
  />
)

export default Input