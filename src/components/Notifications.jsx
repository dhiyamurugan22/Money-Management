
import { useState } from 'react'

function Notifications({ onBack }) {
    const [pushNotifications, setPushNotifications] = useState(true)
    const [activityTrends, setActivityTrends] = useState(true)

    const preferences = [
        {
            title: 'Push Notifications',
            description: 'Get reminders and alerts on your device',
            value: pushNotifications,
            onChange: setPushNotifications,
        },
        {
            title: 'Activity & Trends',
            description: 'Get weekly summary of your expenses',
            value: activityTrends,
            onChange: setActivityTrends,
        },
    ]

    return (
        <main className="h-dvh w-full overflow-hidden bg-[#D63348] px-5 py-5 text-black sm:px-8 sm:py-8">
            <div className="mx-auto flex h-full w-full max-w-[1000px] flex-col">

                <header className="relative flex h-16 shrink-0 items-center">
                    <button
                        type="button"
                        onClick={onBack}
                        aria-label="Go back"
                        className="absolute left-0"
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

                    <h1 className="ml-14 text-[clamp(1.8rem,5vw,3.5rem)] font-bold sm:ml-20">
                        Notifications
                    </h1>
                </header>

                <section className="mt-[clamp(3rem,9vh,7rem)]">
                    <h2 className="mb-5 text-[clamp(1.8rem,4.5vw,3rem)] font-bold">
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
                                    className={`relative h-[clamp(2.5rem,6vw,4rem)] w-full rounded-full border-2 border-black transition-colors ${item.value ? 'bg-black' : 'bg-transparent'
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1/2 h-[calc(100%-8px)] aspect-square -translate-y-1/2 rounded-full transition-all ${item.value
                                                ? 'right-1 bg-white'
                                                : 'left-1 bg-black'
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

export default Notifications
