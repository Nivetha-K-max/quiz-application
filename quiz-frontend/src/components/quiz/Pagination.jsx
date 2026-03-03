import React from 'react'

const Pagination = ({ currentPage, totalPages, onNext, onPrev, disabled = false }) => {
  return (
    <div className="flex items-center justify-between mt-8">
      <button
        onClick={onPrev}
        disabled={currentPage === 1 || disabled}
        className="px-6 py-2 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed text-gray-800 font-medium rounded-lg transition-colors duration-200"
      >
        ← Previous
      </button>

      <div className="text-center">
        <p className="text-gray-700 font-medium">
          Page <span className="text-blue-600">{currentPage}</span> of <span className="text-blue-600">{totalPages}</span>
        </p>
        <div className="w-48 h-2 bg-gray-200 rounded-full mt-2 mx-auto">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300"
            style={{ width: `${(currentPage / totalPages) * 100}%` }}
          ></div>
        </div>
      </div>

      <button
        onClick={onNext}
        disabled={currentPage === totalPages || disabled}
        className="px-6 py-2 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed text-gray-800 font-medium rounded-lg transition-colors duration-200"
      >
        Next →
      </button>
    </div>
  )
}

export default Pagination
