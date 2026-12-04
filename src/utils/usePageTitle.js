import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    const prev = document.title
    document.title = title ? `${title} | Mercedes-Benz` : 'Mercedes-Benz | The Electric Future'
    return () => {
      document.title = prev
    }
  }, [title])
}
