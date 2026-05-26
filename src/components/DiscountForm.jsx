import React, { useState } from 'react'
import '../styles/DiscountForm.css'

function DiscountForm({ onCheckEligibility }) {
  const [age, setAge] = useState('')
  const [hasMembership, setHasMembership] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate a slight delay for better UX feedback
    setTimeout(() => {
      onCheckEligibility(age, hasMembership)
      setIsLoading(false)
    }, 300)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e)
    }
  }

  return (
    <form className="discount-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="ageInput" className="form-label">
          Age
        </label>
        <input
          id="ageInput"
          type="number"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          onKeyPress={handleKeyPress}
          min="0"
          className="form-input"
          disabled={isLoading}
        />
      </div>

      <div className="form-group checkbox-group">
        <input
          id="membershipCheckbox"
          type="checkbox"
          checked={hasMembership}
          onChange={(e) => setHasMembership(e.target.checked)}
          className="form-checkbox"
          disabled={isLoading}
        />
        <label htmlFor="membershipCheckbox" className="checkbox-label">
          I have a membership
        </label>
      </div>

      <button
        type="submit"
        className={`btn-check ${isLoading ? 'loading' : ''}`}
        disabled={isLoading}
      >
        {isLoading ? 'Checking...' : 'Check Eligibility'}
      </button>
    </form>
  )
}

export default DiscountForm
