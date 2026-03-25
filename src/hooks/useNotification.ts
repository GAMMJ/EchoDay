import { useState, useCallback } from 'react'

interface Notif { msg: string; type: 'success' | 'error' }

export const useNotification = () => {
  const [notif, setNotif] = useState<Notif | null>(null)
  const show = useCallback((msg: string, type: 'success' | 'error' = 'success') => {
    setNotif({ msg, type })
    setTimeout(() => setNotif(null), 3000)
  }, [])
  return { notif, show }
}
