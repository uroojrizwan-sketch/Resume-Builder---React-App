import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { Toaster, toast } from 'react-hot-toast'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/source-serif-4'
import './index.css'
import App from './App'
import { store, STORAGE_KEY } from './features/resumeSlice'

// Auto-save: write to localStorage whenever the data changes.
let last = store.getState().resumes.list
store.subscribe(() => {
  const next = store.getState().resumes.list
  if (next === last) return
  last = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    toast.error('Browser storage is full. Remove a photo or an old resume.', { id: 'quota' })
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <Toaster position="bottom-center" />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
