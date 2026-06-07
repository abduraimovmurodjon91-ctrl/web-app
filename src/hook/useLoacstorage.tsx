import { useEffect, useState } from 'react'

function useLoacstorage <T>(key:string, initilaValue: T) {
    const [storedValue,setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key)
            return item ? (JSON.parse(item) as T  ) : initilaValue

        }
        catch(err) {
            console.error(err)
            return initilaValue
        }
    })

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue))
        }
        catch (err) {
            console.error(err)
        }
    })
  return [storedValue,setStoredValue] as const 
}

export default useLoacstorage