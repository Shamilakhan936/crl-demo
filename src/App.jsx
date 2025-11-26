import { useState } from 'react'
import LandingPage from './components/LandingPage'
import RoleSelection from './components/RoleSelection'
import ChatScreen from './components/ChatScreen'

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing') // landing, roleSelection, chat
  const [selectedRole, setSelectedRole] = useState(null)

  const handleStartDemo = () => {
    setCurrentScreen('roleSelection')
  }

  const handleRoleSelect = (role) => {
    setSelectedRole(role)
    setCurrentScreen('chat')
  }

  const handleBackToRoles = () => {
    setSelectedRole(null)
    setCurrentScreen('roleSelection')
  }

  const handleBackToLanding = () => {
    setSelectedRole(null)
    setCurrentScreen('landing')
  }

  return (
    <div className="min-h-screen">
      {currentScreen === 'landing' && (
        <LandingPage onStartDemo={handleStartDemo} />
      )}
      
      {currentScreen === 'roleSelection' && (
        <RoleSelection 
          onRoleSelect={handleRoleSelect}
          onBack={handleBackToLanding}
        />
      )}
      
      {currentScreen === 'chat' && selectedRole && (
        <ChatScreen 
          role={selectedRole}
          onBack={handleBackToRoles}
        />
      )}
    </div>
  )
}

export default App

