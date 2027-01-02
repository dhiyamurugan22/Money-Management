
import { useState } from 'react'

function PersonalInformation({ onBack }) {
    const [details, setDetails] = useState({
        fullName: 'Your Name',
        username: '@username',
        email: 'you@example.com',
        phone: '+91 XXXXX XXXXX',
    })

    const [saved, setSaved] = useState(false)

    function handleChange(event) {
        const { name, value } = event.target

        setDetails(prev => ({
            ...prev,
            [name]: value,
        }))

        setSaved(false)
    }

    function handleSave(event) {
        event.preventDefault()
        setSaved(true)
    }

    const fields = [
        { label: 'Full Name', name: 'fullName', type: 'text' },
        { label: 'Username', name: 'username', type: 'text' },
        { label: 'Email Address', name: 'email', type: 'email' },
        { label: 'Phone Number', name: 'phone', type: 'tel' },
    ]

    return (
        <main className="h-dvh w-full overflow-hidden bg-[#DF324C] px-5 py-6 text-black sm:px-8 sm:py-8">
            <div className="mx-auto flex h-full w-full max-w-[850px] flex-col">

                <header className="flex shrink-0 items-center gap-4">
                    <button
                        type="button"
                        onClick={onBack}
                        aria-label="Go back"
                        className="shrink-0"
                    >
                        <svg
                            viewBox="0 0 32 32"
                            className="h-8 w-8 sm:h-10 sm:w-10"
                            fill="none"
                            stroke="black"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M26 16H5M15 6L5 16l10 10" />
                        </svg>
                    </button>

                    <h1 className="text-[clamp(1.65rem,5vw,3.2rem)] font-bold tracking-tight">
                        Personal Information
                    </h1>
                </header>

                <section className="mt-[clamp(2.5rem,8vh,5rem)]">
                    <h2 className="mb-5 text-[clamp(1.4rem,3.5vw,2rem)] font-bold">
                        Account Details
                    </h2>

                    <form onSubmit={handleSave}>
                        <div className="border-t-[3px] border-black">
                            {fields.map(field => (
                                <div
                                    key={field.name}
                                    className="flex min-w-0 flex-col gap-1 border-b-[3px] border-black py-[clamp(0.85rem,2.5vh,1.35rem)]"
                                >
                                    <label
                                        htmlFor={field.name}
                                        className="text-[clamp(1rem,2.5vw,1.4rem)] font-bold"
                                    >
                                        {field.label}
                                    </label>

                                    <input
                                        id={field.name}
                                        name={field.name}
                                        type={field.type}
                                        value={details[field.name]}
                                        onChange={handleChange}
                                        className="w-full min-w-0 bg-transparent text-[clamp(0.95rem,2.5vw,1.35rem)] font-normal outline-none"
                                    />
                                </div>
                            ))}
                        </div>

                        <button
                            type="submit"
                            className="mt-[clamp(1.5rem,4vh,2.5rem)] w-full rounded-full bg-black px-5 py-4 text-[clamp(1rem,2.5vw,1.4rem)] font-bold text-[#DF324C] transition-opacity hover:opacity-90"
                        >
                            {saved ? 'Saved' : 'Save Changes'}
                        </button>
                    </form>
                </section>
            </div>
        </main>
    )
}

export default PersonalInformation
