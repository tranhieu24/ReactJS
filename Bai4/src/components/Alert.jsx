import { useEffect, useState } from 'react'
import './Alert.css'

function Alert({ type = "success", message, onClose }) {
  const [visible, setVisible] = useState(false)

  // Fade in khi mount
  useEffect(() => {
    setVisible(true)
  }, [])

  // Xử lý fade out
  function handleClose() {
        setVisible(false)
        setTimeout(() => {
            onClose()
        }, 300) // khớp với CSS transition
    }

  return (
    <div className={`alert alert-${type} ${visible ? 'show' : ''}`}>
      <span>{message}</span>
      <button className="close-btn" onClick={handleClose}>×</button>
    </div>
  )
}

export default Alert