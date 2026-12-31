
import { useState } from 'react'

function PrivacySecurity({ onBack }) {
    const [biometricLock, setBiometricLock] = useState(true)
    const [anonymousAnalytics, setAnonymousAnalytics] = useState(false)

    const preferences = [
        {
            title: 'Biometric Lock',
            description: 'Use Face ID or Touch ID to unlock',
            value: biometricLock,
            onChange: setBiometricLock,
        },
        {
            title: 'Anonymous Analytics',
            description: 'Share anonymous usage data to help us improve',
            value: anonymousAnalytics,
            onChange: setAnonymousAnalytics,
        },
    ]

    return (
        <main className="h-dvh w-full overflow-hidden bg-[#D13349] px-5 py-6 text-black sm:px-8 sm:py-8">
            <div className="mx-auto flex h-full w-full max-w-[1000px] flex-col">

                <header className="shrink-0">
                    <button
                        type="button"
                        onClick={onBack}
                        aria-label="Go back"
                        className="mb-5"
                    >
                        <svg
                            viewBox="0 0 32 32"
                            className="h-9 w-9 sm:h-11 sm:w-11"
                            fill="none"
                            stroke="black"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M26 16H5M15 6L5 16l10 10" />
                        </svg>
                    </button>

                    <h1 className="text-[clamp(2rem,6vw,3.5rem)] font-bold leading-tight">
                        Privacy &amp; Security
                    </h1>
                </header>

                <section className="mt-[clamp(2.5rem,7vh,5rem)]">
                    <h2 className="mb-5 text-[clamp(1.7rem,4vw,2.5rem)] font-bold">
                        Preferences
                    </h2>

                    <div className="border-t-[3px] border-black">
                        {preferences.map(item => (
                            <div
                                key={item.title}
                                className="grid min-h-[clamp(7rem,17vh,10rem)] grid-cols-[minmax(0,1fr)_clamp(4rem,12vw,7rem)] items-center gap-3 border-b-[3px] border-black py-4"
                            >
                                <div className="min-w-0">
                                    <h3 className="text-[clamp(1.1rem,3.5vw,2rem)] font-bold">
                                        {item.title}
                                    </h3>

                                    <p className="text-[clamp(0.9rem,2.8vw,1.5rem)]">
                                        {item.description}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={item.value}
                                    aria-label={item.title}
                                    onClick={() => item.onChange(!item.value)}
                                    className={`relative h-[clamp(2.5rem,6vw,4rem)] w-full rounded-full border-2 border-black ${item.value ? 'bg-black' : 'bg-black'
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1/2 h-[calc(100%-8px)] aspect-square -translate-y-1/2 rounded-full bg-white transition-all ${item.value ? 'right-1' : 'left-1'
                                            }`}
                                    />
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    )
}

export default PrivacySecurity
