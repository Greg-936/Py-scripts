import React from 'react'
import '../styles/ResultMessage.css'

function ResultMessage({ isEligible, message }) {
  return (
    <div className={`result-message ${isEligible ? 'eligible' : 'not-eligible'}`}>
      <div className="result-icon">
        {isEligible ? '✓' : '✗'}
      </div>
      <p className="result-text">{message}</p>
    </div>
  )
}

export default ResultMessage
