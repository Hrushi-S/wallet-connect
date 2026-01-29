import { useEffect } from 'react'
import { useAccount, useDisconnect } from 'wagmi'
import { useWeb3Modal } from '@web3modal/wagmi/react'

export function ConnectionHandler() {
  const { isConnected, isReconnecting, address } = useAccount()
  const { disconnect } = useDisconnect()
  const { open } = useWeb3Modal()

  useEffect(() => {
    // Handle reconnection logic
    if (isReconnecting) {
      console.log('Attempting to reconnect wallet...')
    }
  }, [isReconnecting])

  useEffect(() => {
    // Log connection status changes
    if (isConnected && address) {
      console.log('✅ Wallet connected:', address)
      // Store last connection time in local storage
      localStorage.setItem('wallet_last_connected', new Date().toISOString())
    } else if (!isConnected && !isReconnecting) {
      console.log('❌ Wallet disconnected')
    }
  }, [isConnected, address, isReconnecting])

  // Check for stale sessions (optional - detect if session is older than 7 days)
  useEffect(() => {
    const lastConnected = localStorage.getItem('wallet_last_connected')
    if (lastConnected && isConnected) {
      const daysSinceConnection = (Date.now() - new Date(lastConnected).getTime()) / (1000 * 60 * 60 * 24)
      
      if (daysSinceConnection > 7) {
        console.warn('⚠️ Wallet session is older than 7 days, consider reconnecting')
        // Optionally show a notification to user
      }
    }
  }, [isConnected])

  // This component doesn't render anything - it just handles connection logic
  return null
}
