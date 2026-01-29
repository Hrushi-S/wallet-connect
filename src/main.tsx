import React from 'react'
import ReactDOM from 'react-dom/client'
import { WagmiProvider } from 'wagmi'
import { QueryClientProvider } from '@tanstack/react-query'
import App from './App'
import { config, queryClient } from './config/wagmi'
import './index.css'

// Enable wagmi persistence - wallet sessions persist across reloads
import { reconnect } from '@wagmi/core'

// Reconnect on app load if there's a saved session
reconnect(config)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WagmiProvider config={config} reconnectOnMount={true}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
)
