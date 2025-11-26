import React from 'react'
import { roles } from '../../data/content'
import { Navbar } from '../common'

function RoleSelection({ onRoleSelect, onBack }) {
  const totalRoles = roles.length
  const activeRoles = roles.filter(role => role.isDemoRole).length
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onBack={onBack} title="CrisisReady Coach" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
            Choose Your Role
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto mb-4 sm:mb-6 px-4">
            Choose a role to explore how CrisisReady Coach would support that position.
          </p>
          
          {/* Stats */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4 sm:mb-6">
            <div className="flex items-center gap-2 text-gray-700">
              <span className="font-semibold text-xl sm:text-2xl">{totalRoles}</span>
              <span className="text-xs sm:text-sm">Total Roles</span>
            </div>
            <div className="w-px h-6 sm:h-8 bg-gray-300"></div>
            <div className="flex items-center gap-2 text-primary">
              <span className="font-semibold text-xl sm:text-2xl">{activeRoles}</span>
              <span className="text-xs sm:text-sm">Demo Active</span>
            </div>
          </div>
          
          {/* Info Banner */}
          <div className="inline-flex items-center gap-2 sm:gap-3 bg-blue-50 border border-blue-200 rounded-lg px-4 sm:px-6 py-2 sm:py-3 mx-4">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span className="text-xs sm:text-sm font-medium text-blue-900">
              {activeRoles} roles have interactive demo questions available
            </span>
          </div>
        </div>

        {/* Roles Grid - All 10 Roles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => onRoleSelect(role)}
              className="group text-left bg-white rounded-xl p-5 sm:p-6 border-2 border-gray-200 hover:border-primary hover:shadow-xl transition-all"
            >
              {/* Icon */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:from-primary group-hover:to-primary-light transition-all">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-gray-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>

              {/* Role Name */}
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 leading-tight">
                {role.name}
              </h3>

              {/* Badge */}
              {role.isDemoRole ? (
                <span className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 bg-gradient-to-r from-primary to-primary-light text-white text-xs font-semibold rounded-full">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Demo Available
                </span>
              ) : (
                <span className="inline-block px-2.5 sm:px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">
                  View Only
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RoleSelection
