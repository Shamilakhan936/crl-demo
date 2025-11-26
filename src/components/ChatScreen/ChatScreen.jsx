import React, { useState, useEffect, useRef } from 'react'
import { welcomeMessages, findMatchingQuestion, demoQuestions } from '../../data/content'
import { Navbar } from '../common'

function ChatScreen({ role, onBack }) {
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const messagesEndRef = useRef(null)
  
  const availableQuestions = role.isDemoRole ? demoQuestions[role.id] : []

  useEffect(() => {
    const welcomeMsg = welcomeMessages[role.id]
    if (welcomeMsg) {
      setMessages([{
        id: Date.now(),
        type: 'coach',
        content: welcomeMsg
      }])
    }
  }, [role.id])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleQuestionClick = (question) => {
    setInputValue(question)
    setShowSuggestions(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    setShowSuggestions(false)
    
    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue.trim()
    }
    setMessages(prev => [...prev, userMessage])
    
    if (role.isDemoRole) {
      const matchedQuestion = findMatchingQuestion(role.id, inputValue)
      
      if (matchedQuestion) {
        setIsTyping(true)
        
        setTimeout(() => {
          setIsTyping(false)
          
          const coachMessage = {
            id: Date.now() + 1,
            type: 'coach',
            content: matchedQuestion.answer,
            questionType: matchedQuestion.type,
            downloadLabel: matchedQuestion.downloadLabel,
            downloadFile: matchedQuestion.downloadFile
          }
          setMessages(prev => [...prev, coachMessage])
        }, 1000)
      }
    }
    
    setInputValue('')
  }

  const handleDownload = (fileName) => {
    const link = document.createElement('a')
    link.href = `/${fileName}`
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar onBack={onBack} title="CrisisReady Coach" subtitle={role.name} />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-8">
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 sm:gap-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type === 'coach' && (
                <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary to-primary-light shadow-md flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              )}
              
              <div className={`max-w-[85%] sm:max-w-2xl rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 shadow-md ${
                message.type === 'user' 
                  ? 'bg-gradient-to-br from-primary to-primary-light text-white' 
                  : 'bg-white text-gray-900 border border-gray-200'
              }`}>
                <p className="text-sm sm:text-[15px] leading-relaxed whitespace-pre-wrap">{message.content}</p>
                
                {message.questionType === 'deliverable' && message.downloadLabel && (
                  <button
                    onClick={() => handleDownload(message.downloadFile)}
                    className="mt-4 sm:mt-5 w-full flex items-center justify-between gap-2 sm:gap-3 bg-gradient-to-r from-primary to-primary-light hover:from-primary-dark hover:to-primary text-white px-4 sm:px-5 py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    <span className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-left text-xs sm:text-sm leading-tight">{message.downloadLabel}</span>
                    </span>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                )}
              </div>

              {message.type === 'user' && (
                <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 shadow-md flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary to-primary-light shadow-md flex items-center justify-center">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 shadow-md">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-500 italic ml-2">Coach is typing...</span>
                </div>
              </div>
            </div>
          )}

          {/* Suggested Questions */}
          {showSuggestions && availableQuestions.length > 0 && messages.length === 1 && (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg">
              <div className="flex items-center gap-2 mb-4 sm:mb-5">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <h3 className="text-sm sm:text-base font-bold text-gray-900">Try asking one of these questions:</h3>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {availableQuestions.map((q, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuestionClick(q.question)}
                    className="w-full text-left bg-white hover:bg-blue-50 border-2 border-blue-200 hover:border-blue-400 rounded-lg sm:rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm text-gray-800 font-medium transition-all hover:shadow-md"
                  >
                    {q.question}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 bg-white px-4 sm:px-6 py-3 sm:py-5 shadow-lg">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex gap-2 sm:gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your question..."
            disabled={isTyping}
            className="flex-1 px-4 sm:px-5 py-3 sm:py-4 bg-gray-50 border-2 border-gray-300 rounded-lg sm:rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 disabled:opacity-50 transition-all text-sm sm:text-base"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary to-primary-light text-white font-semibold rounded-lg sm:rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-xl transition-all text-sm sm:text-base whitespace-nowrap"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  )
}

export default ChatScreen
