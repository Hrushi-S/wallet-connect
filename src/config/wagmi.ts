import { createWeb3Modal } from '@web3modal/wagmi/react'
import { defaultWagmiConfig } from '@web3modal/wagmi/react/config'
import { WagmiProvider } from 'wagmi'
import { mainnet, base } from 'wagmi/chains'
import { QueryClient } from '@tanstack/react-query'

// Get projectId from environment variable
// Get yours from https://cloud.walletconnect.com
const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID

if (!projectId) {
  throw new Error('VITE_WALLETCONNECT_PROJECT_ID is not set. Please add it to your .env file.')
}

const metadata = {
  name: 'Finternet Wallet',
  description: 'Web3 Wallet Connection with WalletConnect',
  url: 'https://finternet-wallet.com',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
}

// Configure chains - Updated to include Base per user story
const chains = [mainnet, base] as const

// Create wagmiConfig with session persistence enabled
export const config = defaultWagmiConfig({
  chains,
  projectId,
  metadata,
  // Enable session persistence - wallet connection persists across page reloads
  enableWalletConnect: true,
  enableInjected: true,
  enableCoinbase: false,
})

// Create modal with improved UX settings
export const modal = createWeb3Modal({
  wagmiConfig: config,
  projectId,
  enableAnalytics: true,
  themeMode: 'light',
  themeVariables: {
    '--w3m-accent': '#111827',
    '--w3m-border-radius-master': '8px'
  },
  // Featured wallet list
  featuredWalletIds: [
    'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96', // MetaMask
    '4622a2b2d6af1c9844944291e5e7351a6aa24cd7b23099efac1b2fd875da31a0', // Trust Wallet
    '1ae92b26df02f0abca6304df07debccd18262fdf5fe82daa81593582dac9a369', // Rainbow
    'fd20dc426fb37566d803205b19bbc1d4096b248ac04548e3cfb6b3a38bd033aa', // Coinbase (if you want it via WalletConnect instead)
  ],
})

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Keep cached data for reconnection handling
      gcTime: 1_000 * 60 * 60 * 24, // 24 hours
    },
  },
})
