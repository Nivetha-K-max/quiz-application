import React, { memo } from 'react'
import PropTypes from 'prop-types'

const QuestionCard = memo(({ question, questionNumber, selectedIndex, onSelect, disabled }) => {
  if (!question) return null

  const questionText = question.questionText || question.question || question.text || 'Question not available'
  const options = question.options || [question.option1, question.option2, question.option3, question.option4].filter(Boolean)

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 transition-shadow hover:shadow-lg">
      <div className="mb-6">
        <div className="text-sm text-gray-500 mb-2">Question {questionNumber}</div>
        <h2 className="text-lg font-semibold text-gray-900">{questionText}</h2>
      </div>

      <div className="space-y-3">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => !disabled && onSelect(index)}
            disabled={disabled}
            aria-label={`Option ${index + 1}: ${option}`}
            className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
              selectedIndex === index
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex items-center">
              <div
                className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all ${
                  selectedIndex === index ? 'border-blue-500 bg-blue-500' : 'border-gray-300 bg-white'
                }`}
              >
                {selectedIndex === index && <div className="w-2 h-2 bg-white rounded-full"></div>}
              </div>
              <span className={`font-medium ${selectedIndex === index ? 'text-blue-700' : 'text-gray-900'}`}>
                {option}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
})

QuestionCard.displayName = 'QuestionCard'

QuestionCard.propTypes = {
  question: PropTypes.object.isRequired,
  questionNumber: PropTypes.number.isRequired,
  selectedIndex: PropTypes.number,
  onSelect: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
}

QuestionCard.defaultProps = {
  disabled: false,
  selectedIndex: -1,
}

export default QuestionCard