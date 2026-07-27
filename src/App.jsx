import { useState } from 'react'
import Login from './components/Login.jsx'
import Home from './components/Home.jsx'
import Dashboard from './components/Dashboard.jsx'
import Projects from './components/Projects.jsx'
import IntakeProjectName from './components/IntakeProjectName.jsx'
import SupplierSearch from './components/SupplierSearch.jsx'
import IntakePrimaryIntent from './components/IntakePrimaryIntent.jsx'
import IntakeDocuments from './components/IntakeDocuments.jsx'
import DiagnosticPreferences from './components/DiagnosticPreferences.jsx'
import MarketIntelligence from './components/MarketIntelligence.jsx'
import ApproachScreen from './components/ApproachScreen.jsx'
import IntakeLevers from './components/IntakeLevers.jsx'
import IntakeGamePlan from './components/IntakeGamePlan.jsx'
import IntakeEssentials from './components/IntakeEssentials.jsx'
import { IntakeProvider } from './components/intake/IntakeLayout.jsx'

function App() {
  const [screen, setScreen] = useState('login')

  return (
    <IntakeProvider route={screen} onNavigate={setScreen}>
      {screen === 'login' && <Login onSubmit={() => setScreen('home')} />}
      {screen === 'dashboard' && <Dashboard onNavigate={setScreen} />}
      {screen === 'projects' && <Projects onNavigate={setScreen} />}
      {screen === 'intake' && <IntakeProjectName onNavigate={setScreen} />}
      {screen === 'intake-supplier' && <SupplierSearch onNavigate={setScreen} />}
      {screen === 'intake-intent' && <IntakePrimaryIntent onNavigate={setScreen} />}
      {screen === 'intake-documents' && <IntakeDocuments onNavigate={setScreen} />}
      {screen === 'diagnostic' && <DiagnosticPreferences onNavigate={setScreen} />}
      {screen === 'market' && <MarketIntelligence onNavigate={setScreen} />}
      {screen === 'approach' && <ApproachScreen onNavigate={setScreen} />}
      {screen === 'levers' && <IntakeLevers onNavigate={setScreen} />}
      {screen === 'game-plan' && <IntakeGamePlan onNavigate={setScreen} />}
      {screen === 'essentials' && <IntakeEssentials onNavigate={setScreen} />}
      {screen === 'home' && <Home onNavigate={setScreen} />}
    </IntakeProvider>
  )
}

export default App
