import { useState } from 'react'
import Alert from './components/Alert'

function App() {
  const [alert, setAlert] = useState(null)

  const showAlert = (type) => {
    setAlert({ type, message: `This is ${type} message` })
  }

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => showAlert('success')}>Success</button>
      <button onClick={() => showAlert('warning')}>Warning</button>
      <button onClick={() => showAlert('error')}>Error</button>

      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}
    </div>
  )
}

export default App