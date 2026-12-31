
function Settings({
    onBack,
    onCurrency,
    onNotifications,
    onPrivacySecurity,
    onAbout,
}) {
    const settingsItems = [
        {
            title: 'Currency',
            description: 'Choose your preferred currency',
            onClick: onCurrency,
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <ellipse cx="20" cy="10" rx="15" ry="6" />
                    <path d="M5 10v9c0 4 30 4 30 0v-9c0 8-30 8-30 0z" />
                    <ellipse cx="29" cy="29" rx="15" ry="6" />
                    <path d="M14 29v9c0 4 30 4 30 0v-9c0 8-30 8-30 0z" />
                </svg>
            ),
        },
        {
            title: 'Notifications',
            description: 'Manage reminders and alerts',
            onClick: onNotifications,
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <path d="M24 4c-8 0-13 6-13 15v9L6 36v3h36v-3l-5-8v-9c0-9-5-15-13-15z" />
                    <path d="M17 41c1 5 13 5 14 0z" />
                </svg>
            ),
        },
        {
            title: 'Privacy & Security',
            description: 'Password and account security',
            onClick: onPrivacySecurity,
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <path d="M24 2 45 10v14c0 12-9 19-21 22C12 43 3 36 3 24V10z" />
                    <path d="m13 24 8 8 15-16" fill="none" stroke="#E03C54" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            title: 'About Gurl Math',
            description: 'App information and version',
            onClick: onAbout,
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <circle cx="24" cy="24" r="22" />
                    <circle cx="24" cy="13" r="3" fill="#E03C54" />
                    <rect x="21" y="19" width="6" height="18" rx="3" fill="#E03C54" />
                </svg>
            ),
        },
    ]

    return (
        <main className="h-dvh w-full overflow-hidden bg-[#E03C54] px-5 py-5 text-black sm:px-8 sm:py-8">
            <div className="mx-auto flex h-full w-full max-w-[1000px] flex-col">

                <header className="relative flex h-16 shrink-0 items-center justify-center">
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

                    <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold">
                        Settings
                    </h1>
                </header>

                <section className="mt-[clamp(3rem,10vh,7rem)] shrink-0">
                    <h2 className="mb-3 text-[clamp(1.8rem,4.5vw,3rem)] font-bold">
                        Preferences
                    </h2>

                    <div className="border-t-[3px] border-black">
                        {settingsItems.map(item => (
                            <button
                                key={item.title}
                                type="button"
                                onClick={item.onClick}
                                className="grid min-h-[clamp(5.5rem,15vh,8rem)] w-full grid-cols-[clamp(3rem,10vw,6rem)_minmax(0,1fr)_2rem] items-center gap-3 border-b-[3px] border-black py-3 text-left sm:gap-5"
                            >
                                <span className="flex items-center justify-center">
                                    <span className="h-[clamp(2.5rem,7vh,4rem)] w-[clamp(2.5rem,7vh,4rem)]">
                                        {item.icon}
                                    </span>
                                </span>

                                <span className="flex min-w-0 flex-col">
                                    <span className="text-[clamp(1.1rem,3vw,2rem)] font-bold">
                                        {item.title}
                                    </span>
                                    <span className="text-[clamp(0.85rem,2.5vw,1.5rem)]">
                                        {item.description}
                                    </span>
                                </span>

                                <svg
                                    viewBox="0 0 24 24"
                                    className="h-7 w-7 justify-self-end sm:h-9 sm:w-9"
                                    fill="none"
                                    stroke="black"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="m9 4 8 8-8 8" />
                                </svg>
                            </button>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    )
}

export default Settings
