
import { useState } from 'react'

const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/

function Signup({ onLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [error, setError] = useState('')

    function handleSignup(event) {
        event.preventDefault()
        setError('')

        if (!email.trim() || !password || !confirmPassword) {
            setError('Please fill in all fields.')
            return
        }

        if (!strongPasswordRegex.test(password)) {
            setError('Password must meet all the strength requirements.')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }

        setError('Signup is not connected to the backend yet.')
    }

    return (
        <main className="h-dvh w-full overflow-hidden bg-[#E03C56] px-5 py-3 text-black sm:px-6 sm:py-4">
            <div className="mx-auto flex h-full w-full max-w-[480px] flex-col">

                <h1 className="shrink-0 text-center text-[clamp(2rem,7vw,3rem)] font-bold leading-tight">
                    Gurl Math
                </h1>

                <h2 className="mb-[clamp(0.5rem,2vh,1.25rem)] mt-[clamp(0.75rem,2.5vh,1.5rem)] shrink-0 text-[clamp(2rem,7vw,3rem)] font-bold leading-tight">
                    Signup
                </h2>

                <form onSubmit={handleSignup} className="flex min-h-0 flex-col">
                    <label htmlFor="signup-email" className="mb-1.5 text-base font-bold">
                        Email
                    </label>

                    <input
                        id="signup-email"
                        type="email"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        autoComplete="email"
                        className="mb-3 h-[clamp(2.5rem,6vh,3.5rem)] w-full shrink-0 border-[3px] border-black bg-transparent px-3 text-base outline-none"
                    />

                    <label htmlFor="signup-password" className="mb-1.5 text-base font-bold">
                        New Password
                    </label>

                    <input
                        id="signup-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        autoComplete="new-password"
                        className="h-[clamp(2.5rem,6vh,3.5rem)] w-full shrink-0 border-[3px] border-black bg-transparent px-3 text-base outline-none"
                    />

                    <label className="mt-2 flex shrink-0 items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={event => setShowPassword(event.target.checked)}
                        />
                        Show Password
                    </label>

                    <p className="mt-1.5 shrink-0 text-xs leading-relaxed">
                        8+ characters, uppercase, lowercase, number and special character. No spaces.
                    </p>

                    <label htmlFor="confirm-password" className="mb-1.5 mt-3 text-base font-bold">
                        Confirm Password
                    </label>

                    <input
                        id="confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={event => setConfirmPassword(event.target.value)}
                        autoComplete="new-password"
                        className="h-[clamp(2.5rem,6vh,3.5rem)] w-full shrink-0 border-[3px] border-black bg-transparent px-3 text-base outline-none"
                    />

                    <label className="mt-2 flex shrink-0 items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={showConfirmPassword}
                            onChange={event => setShowConfirmPassword(event.target.checked)}
                        />
                        Show Password
                    </label>

                    {error && (
                        <p role="alert" className="mt-2 shrink-0 text-xs font-bold">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="mx-auto mt-3 shrink-0 border-[3px] border-black px-10 py-2.5 font-bold"
                    >
                        Signup
                    </button>
                </form>

                <p className="mt-auto shrink-0 pt-3 text-center text-sm sm:text-base">
                    Already have an account?{' '}
                    <button
                        type="button"
                        className="font-bold underline"
                        onClick={onLogin}
                    >
                        Login
                    </button>
                </p>

            </div>
        </main>
    )
}

export default Signup
