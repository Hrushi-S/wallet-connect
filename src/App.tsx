import { Navbar } from './components/Navbar'
import { ConnectionHandler } from './components/ConnectionHandler'
import './App.css'

function App() {
  return (
    <div className="app">
      {/* Handle connection state and session persistence */}
      <ConnectionHandler />
      
      {/* Navigation bar with wallet button in top right */}
      <Navbar />
      
      <header className="app-header">
        <h1>Building</h1>
        <p>the Financial System for the future</p>
      </header>
      
      <main className="app-main">
        <div className="card">
          <h2>Welcome to Finternet</h2>
          <p>
            The universal digital infrastructure that interconnects financial ecosystems — 
            empowering billions of individuals and millions of businesses by placing them at the 
            center of their financial lives.
          </p>
        </div>
        
        <div className="features">
          <div className="feature-card">
            <h3>🔐 Secure</h3>
            <p>Connect securely using WalletConnect protocol</p>
          </div>
          <div className="feature-card">
            <h3>📱 Mobile Compatible</h3>
            <p>Scan QR code with your mobile wallet app</p>
          </div>
          <div className="feature-card">
            <h3>🌐 Multi-Chain</h3>
            <p>Support for Ethereum & Base</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
