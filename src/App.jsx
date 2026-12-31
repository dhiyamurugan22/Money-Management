
import { useState, useEffect } from 'react'
import Cover from './components/Cover'
import Login from './components/Login'
import Signup from './components/Signup'
import Dashboard from './components/Dashboard'
import Profile from './components/Profile'
import Settings from './components/Settings'
import Currency from './components/Currency'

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
  if (currentScreen === 'profile') {
    return <Profile onBack={() => setCurrentScreen('dashboard')} />
  }

  if (currentScreen === 'dashboard') {
    return (
      <Dashboard
        onProfile={() => setCurrentScreen('profile')}
        onSettings={() => setCurrentScreen('settings')}
      />
    )
  }
  if (currentScreen === 'settings') {
    return (
      <Settings
        onBack={() => setCurrentScreen('dashboard')}
        onCurrency={() => setCurrentScreen('currency')}
      />
    )
  }
  if (currentScreen === 'currency') {
    return (
      <Currency
        onBack={() => setCurrentScreen('settings')}
      />
    )
  }

  return (
    <Login
      onSignup={() => setCurrentScreen('signup')}
      onLogin={() => setCurrentScreen('dashboard')}
    />
  )
}

export default App
