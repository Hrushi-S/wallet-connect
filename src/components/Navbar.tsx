import { WalletButton } from './WalletButton'
import './Navbar.css'

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="navbar-logo">ƒ</span>
          <span className="navbar-title">Finternet</span>
        </div>
        
        <div className="navbar-actions">
          <WalletButton />
        </div>
      </div>
    </nav>
  )
}
