import React from 'react'

const Checkbox = ({ checked, onChange, label }) => (
  <label className="checkbox-container" style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
    <input 
      type="checkbox" 
      checked={checked} 
      onChange={onChange}
      style={{ marginRight: '8px' }}
    />
    <span>{label}</span>
  </label>
)

export default Checkbox