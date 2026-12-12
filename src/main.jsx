import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { ApolloProvider } from '@apollo/client/react'

import { apolloClient } from './graphql/apolloClient.js'
import SeguimientoProvider from './context/SeguimientoProvider.jsx'

import App from './App.jsx'
import './index.css'

const { worker } = await import('./mocks/browser.js')

await worker.start({
  serviceWorker: {
    url: `${import.meta.env.BASE_URL}mockServiceWorker.js`
  },
  onUnhandledFrame: 'bypass'
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <SeguimientoProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </SeguimientoProvider>
    </ApolloProvider>
  </StrictMode>
)