
import { useState, useEffect } from 'react'

import Cover from './components/Cover'
import Login from './components/Login'
import Signup from './components/Signup'
import Dashboard from './components/Dashboard'
import Profile from './components/Profile'
import Settings from './components/Settings'
import Currency from './components/Currency'
import Notifications from './components/Notifications'
import PrivacySecurity from './components/PrivacySecurity'
import About from './components/About'
import Terms from './components/Terms'
import PrivacyPolicy from './components/PrivacyPolicy'
import RateApp from './components/RateApp'
import PersonalInformation from './components/PersonalInformation'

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
    return (
      <Dashboard
        onProfile={() => setCurrentScreen('profile')}
        onSettings={() => setCurrentScreen('settings')}
      />
    )
  }

  if (currentScreen === 'profile') {
    return (
      <Profile
        onBack={() => setCurrentScreen('dashboard')}
        onPersonalInformation={() => setCurrentScreen('personal-information')}
      />
    )
  }

  if (currentScreen === 'personal-information') {
    return (
      <PersonalInformation
        onBack={() => setCurrentScreen('profile')}
      />
    )
  }

  if (currentScreen === 'settings') {
    return (
      <Settings
        onBack={() => setCurrentScreen('dashboard')}
        onCurrency={() => setCurrentScreen('currency')}
        onNotifications={() => setCurrentScreen('notifications')}
        onPrivacySecurity={() => setCurrentScreen('privacy-security')}
        onAbout={() => setCurrentScreen('about')}
      />
    )
  }

  if (currentScreen === 'currency') {
    return <Currency onBack={() => setCurrentScreen('settings')} />
  }

  if (currentScreen === 'notifications') {
    return <Notifications onBack={() => setCurrentScreen('settings')} />
  }

  if (currentScreen === 'privacy-security') {
    return <PrivacySecurity onBack={() => setCurrentScreen('settings')} />
  }

  if (currentScreen === 'about') {
    return (
      <About
        onBack={() => setCurrentScreen('settings')}
        onTerms={() => setCurrentScreen('terms')}
        onPrivacyPolicy={() => setCurrentScreen('privacy-policy')}
        onRateApp={() => setCurrentScreen('rate-app')}
      />
    )
  }

  if (currentScreen === 'terms') {
    return <Terms onBack={() => setCurrentScreen('about')} />
  }

  if (currentScreen === 'privacy-policy') {
    return <PrivacyPolicy onBack={() => setCurrentScreen('about')} />
  }

  if (currentScreen === 'rate-app') {
    return <RateApp onBack={() => setCurrentScreen('about')} />
  }

  return (
    <Login
      onSignup={() => setCurrentScreen('signup')}
      onLogin={() => setCurrentScreen('dashboard')}
    />
  )
}

export default App
