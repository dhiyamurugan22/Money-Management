
import { useState } from 'react'

const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/

function Login({ onSignup, onLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')

    function handleLogin(event) {
        event.preventDefault()
        setError('')

        if (!email.trim() || !password) {
            setError('Please enter your email and password.')
            return
        }

        if (!strongPasswordRegex.test(password)) {
            setError('Please enter a password that meets all the strength requirements.')
            return
        }

        onLogin()
    }

    return (
        <main className="h-dvh w-full overflow-hidden bg-[#E03C56] px-5 py-4 text-black sm:px-6">
            <div className="mx-auto flex h-full w-full max-w-[480px] flex-col">
                <h1 className="mb-[clamp(1.5rem,8vh,5rem)] text-center text-[clamp(2rem,7vw,3rem)] font-bold">
                    Gurl Math
                </h1>

                <h2 className="mb-[clamp(1rem,4vh,2.5rem)] text-[clamp(2rem,7vw,3rem)] font-bold">
                    Login
                </h2>

                <form onSubmit={handleLogin} className="flex flex-col">
                    <label htmlFor="email" className="mb-2 font-bold">
                        Email
                    </label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        autoComplete="email"
                        className="mb-5 h-12 w-full border-[3px] border-black bg-transparent px-3 outline-none"
                    />

                    <label htmlFor="password" className="mb-2 font-bold">
                        Password
                    </label>

                    <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        autoComplete="current-password"
                        className="h-12 w-full border-[3px] border-black bg-transparent px-3 outline-none"
                    />

                    <label className="mt-3 flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={event => setShowPassword(event.target.checked)}
                        />
                        Show Password
                    </label>

                    {error && (
                        <p role="alert" className="mt-3 text-sm font-bold">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="mx-auto mt-8 border-[3px] border-black px-10 py-3 font-bold"
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        className="mt-4 text-center text-sm underline"
                        onClick={() => alert('Forgot Password functionality will be connected later.')}
                    >
                        Forget Password?
                    </button>
                </form>

                <p className="mt-auto pt-8 text-center text-sm sm:text-base">
                    Don't have an account?{' '}
                    <button
                        type="button"
                        className="font-bold underline"
                        onClick={onSignup}
                    >
                        Signup
                    </button>
                </p>
            </div>
        </main>
    )
}

export default Login
