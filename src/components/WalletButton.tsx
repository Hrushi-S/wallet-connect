import { useWeb3Modal } from '@web3modal/wagmi/react'
import { useAccount, useDisconnect, useChainId } from 'wagmi'
import { useState, useEffect, useRef } from 'react'
import { mainnet, base } from 'wagmi/chains'

export function WalletButton() {
  const { open } = useWeb3Modal()
  const { address, isConnected, isReconnecting } = useAccount()
  const { disconnect } = useDisconnect()
  const chainId = useChainId()
  const [showDetails, setShowDetails] = useState(false)
  const [copied, setCopied] = useState(false)
  const detailsRef = useRef<HTMLDivElement>(null)

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Close details when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (detailsRef.current && !detailsRef.current.contains(event.target as Node)) {
        setShowDetails(false)
      }
    }

    if (showDetails) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDetails])

  const getChainInfo = (id: number) => {
    switch (id) {
      case mainnet.id:
        return { name: 'Ethereum', color: '#627EEA' }
      case base.id:
        return { name: 'Base', color: '#0052FF' }
      default:
        return { name: 'Unknown', color: '#6B7280' }
    }
  }

  const chainInfo = getChainInfo(chainId)

  const handleButtonClick = () => {
    if (isConnected) {
      setShowDetails(!showDetails)
    } else {
      open()
    }
  }

  const handleDisconnect = () => {
    disconnect()
    setShowDetails(false)
  }

  if (isReconnecting) {
    return (
      <div className="wallet-button-container">
        <button className="wallet-button" disabled>
          <span className="wallet-spinner"></span>
          Reconnecting...
        </button>
      </div>
    )
  }

  return (
    <div className="wallet-button-container" ref={detailsRef}>
      <button 
        onClick={handleButtonClick}
        className={`wallet-button ${isConnected ? 'wallet-button-connected' : ''}`}
      >
        {isConnected ? (
          <>
            <span className="wallet-indicator"></span>
            Connected
          </>
        ) : (
          'Link a Wallet'
        )}
      </button>
      
      {isConnected && address && showDetails && (
        <div className="wallet-dropdown">
          <div className="wallet-dropdown-row">
            <span className="wallet-dropdown-label">Network</span>
            <span className="wallet-dropdown-value" style={{ color: chainInfo.color }}>
              {chainInfo.name}
            </span>
          </div>
          
          <div className="wallet-dropdown-row">
            <span className="wallet-dropdown-label">Address</span>
            <div className="wallet-dropdown-address-row">
              <span className="wallet-dropdown-value">{formatAddress(address)}</span>
              <button 
                onClick={copyAddress}
                className="copy-btn"
                title="Copy address"
              >
                {copied ? '✓' : '📋'}
              </button>
            </div>
          </div>

          <button 
            onClick={handleDisconnect}
            className="disconnect-wallet-button"
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  )
}
