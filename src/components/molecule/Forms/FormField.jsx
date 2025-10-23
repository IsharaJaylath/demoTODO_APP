import React from 'react'
import { Input } from '../../atoms'

const FormField = ({ label, name, value, onChange }) => {
  const handleChange = (e) => {
    onChange({ [name]: e.target.value })
  }

  return (
    <div className="form-field" style={{ marginBottom: '16px' }}>
      <label style={{ display: 'block', marginBottom: '4px' }}>{label}</label>
      <Input
        name={name}
        value={value}
        onChange={handleChange}
        placeholder={`Enter ${label.toLowerCase()}`}
      />
    </div>
  )
}

export default FormField