import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.scss'
import App from './App.tsx'
import { store } from './store/index.ts'

const container = document.getElementById('root')

if (container) {
  const root = createRoot(container)

  root.render(
    <Provider store={store}>
      <App />
    </Provider>,
  )
} else {
  throw new Error(
    "Root element with ID 'root' was not found in the document. Ensure there is a corresponding HTML element with the ID 'root' in your HTML file.",
  )
}