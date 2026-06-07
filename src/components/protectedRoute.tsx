import { auth } from "@/firebase"
import { onAuthStateChanged } from "firebase/auth"
import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import Loading from "./features/loading"

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const [loading, setLoading] = useState<boolean>(true)
    const [isAuth, setIsAuth] = useState<boolean>(false)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setIsAuth(!!user)
            setLoading(false)
        })
        return () => unsubscribe()
    }, [])
    if (loading) return (
        <Loading/>
    )

    return isAuth ? <Navigate to="/dashboard" /> : children
}

export default ProtectedRoute