import { useNavigate, NavLink } from "react-router-dom"
import bgImage from "../assets/img/login.jpg"

import AppButton from "../components/features/button"
import { useState } from "react"
import { signup } from "@/auth"
import useUserStore from "../store/useStore"
const SignUp = () => {
    const [text, setText] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const navigate = useNavigate()
    const { login } = useUserStore()
    const {user} = useUserStore()
    console.log(user)
    
    const handleSubmit = async () => {
        try {
            await signup(email, password, text)
            navigate("/dashboard")
            login({
                fullName: text,
                email: email
            })
        }
        catch (err) {
            console.log("Error", err)
        }

    }
    return (
        <section style={{ backgroundImage: `url(${bgImage})` }} className="bg-center bg-cover bg-fixed min-h-screen w-full">
            <div className="flex items-center justify-center min-h-screen  bg-black/30">
                <div className="w-[450px] h-[500px] bg-[#1a1a2e]/90 backdrop:blur-xl px-7 py-8 rounded-2xl">
                    <div className="text-center flex flex-col gap-3">
                        <h1 className="text-2xl text-(--white) font-semibold ">Create Account</h1>
                        <p className="text-white/50">Start your productivity journey</p>
                    </div>
                    <div className="mt-8 flex flex-col gap-5 items-center">
                        <input value={text} onChange={(e) => setText(e.target.value)} required type="text" placeholder="Full name" className="text-white/80 bg-[#fff]/10  p-[8px_16px] font-semibold text-xl h-12 w-[400px] rounded-2xl" />
                        <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" placeholder="email" className="text-white/90 shadow-xl bg-[#fff]/10   p-[8px_16px] font-semibold text-xl h-12 w-[400px] rounded-2xl" />
                        <input value={password} onChange={(e) => setPassword(e.target.value)} required type="password" placeholder="password" className="text-white/90 p-[8px_16px]  bg-[#fff]/10  font-semibold text-xl h-12 w-[400px] rounded-2xl" />
                    </div>
                    <div className="mt-[35px]">
                        <AppButton disabled={!text || !email || !password} onClick={handleSubmit} btnText="Sign Up" className={`bg-(--blue) rounded-2xl p-[8px_12px] w-full h-12 ${!text || !email || !password ? "bg-indigo-700/40 text-white/30 cursor-not-allowed" : "bg-indigo-700 text-white cursor-pointer"}`} />
                        <p className="text-(--white) font-medium mt-[32px]  flex items-center justify-center gap-2  text-[16px]">Already have your account <NavLink to="/login" className="text-(--blue-hover)">login</NavLink></p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SignUp