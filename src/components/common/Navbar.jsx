import React from 'react'

function Navbar({ onBack, title, subtitle }) {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="font-medium text-sm sm:text-base">Back</span>
          </button>

          {/* Center Title */}
          <div className="flex items-center gap-2 sm:gap-3 absolute left-1/2 transform -translate-x-1/2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div className="text-left hidden sm:block">
              <h1 className="text-base sm:text-lg font-semibold text-gray-900 whitespace-nowrap">{title}</h1>
              {subtitle && <p className="text-xs sm:text-sm text-gray-500 whitespace-nowrap truncate max-w-[200px]">{subtitle}</p>}
            </div>
          </div>

          <div className="w-16 sm:w-24"></div>
        </div>
        
        {/* Mobile Title - Show below on small screens if subtitle exists */}
        {subtitle && (
          <div className="sm:hidden pb-3 text-center">
            <p className="text-xs text-gray-600 font-medium">{subtitle}</p>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
