
import { useState, useEffect } from 'react'
import Cover from './components/Cover'
import Login from './components/Login'
import Signup from './components/Signup'
import Dashboard from './components/Dashboard'

function App() {
  const [currentScreen, setCurrentScreen] = useState('cover')

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScreen('login')
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (currentScreen === 'cover') {
    return <Cover />
  }

  if (currentScreen === 'signup') {
    return <Signup onLogin={() => setCurrentScreen('login')} />
  }

  if (currentScreen === 'dashboard') {
    return <Dashboard />
  }

  return (
    <Login
      onSignup={() => setCurrentScreen('signup')}
      onLogin={() => setCurrentScreen('dashboard')}
    />
  )
}

export default App
