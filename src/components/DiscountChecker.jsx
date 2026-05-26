import React, { useState } from 'react'
import DiscountForm from './DiscountForm'
import ResultMessage from './ResultMessage'
import '../styles/DiscountChecker.css'

function DiscountChecker() {
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const validateAge = (ageValue) => {
    if (ageValue === '') {
      return {
        isValid: false,
        message: 'Please enter your age.'
      }
    }

    if (isNaN(ageValue)) {
      return {
        isValid: false,
        message: 'Age must be a valid number.'
      }
    }

    const age = parseFloat(ageValue)

    if (age < 0) {
      return {
        isValid: false,
        message: 'Age cannot be negative.'
      }
    }

    if (!Number.isInteger(age)) {
      return {
        isValid: false,
        message: 'Age must be a whole number.'
      }
    }

    return { isValid: true }
  }

  const handleCheckEligibility = (age, hasMembership) => {
    setError('')
    setResult(null)

    const validation = validateAge(age)
    if (!validation.isValid) {
      setError(validation.message)
      return
    }

    const ageNum = parseInt(age)
    const isEligible = ageNum >= 65 || hasMembership

    setResult({
      isEligible,
      message: isEligible
        ? 'Congratulations! You qualify for a discount.'
        : 'You are not eligible for a discount at this time.'
    })
  }

  return (
    <div className="discount-checker-card">
      <div className="card-header">
        <h1 className="card-title">Discount Eligibility Checker</h1>
        <p className="card-subtitle">Check if you qualify for special discounts</p>
      </div>

      <div className="card-content">
        <DiscountForm onCheckEligibility={handleCheckEligibility} />
        
        {error && <div className="error-message">{error}</div>}
        
        {result && (
          <ResultMessage
            isEligible={result.isEligible}
            message={result.message}
          />
        )}
      </div>
    </div>
  )
}

export default DiscountChecker
