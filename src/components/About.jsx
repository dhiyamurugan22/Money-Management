
function About({ onBack, onTerms, onPrivacyPolicy, onRateApp }) {
    const items = [
        {
            title: 'Terms of Service',
            description: 'View legal agreement',
            onClick: onTerms,
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <path d="M9 2h21l12 12v30a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
                    <path d="M29 2v13h13" fill="none" stroke="#C42B40" strokeWidth="3" />
                    <path d="M14 25h20M14 34h20" stroke="#C42B40" strokeWidth="3" />
                </svg>
            ),
        },
        {
            title: 'Privacy Policy',
            description: 'Read how we handle your data',
            onClick: onPrivacyPolicy,
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <path d="M24 2 45 10v14c0 12-9 19-21 22C12 43 3 36 3 24V10z" />
                    <path d="m13 24 8 8 15-16" fill="none" stroke="#C42B40" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            title: 'Rate App',
            description: 'Support us in the App Store',
            onClick: onRateApp,
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <path d="M24 44 5 25C-5 13 12-2 24 10 36-2 53 13 43 25z" />
                    <path d="m33 13 2 5 5 .5-4 3.5 1 5-4-3-4 3 1-5-4-3.5 5-.5z" fill="#C42B40" />
                </svg>
            ),
        },
    ]

    return (
        <main className="h-dvh w-full overflow-hidden bg-[#C42B40] px-5 py-5 text-black sm:px-8 sm:py-8">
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
                        About Gurl Math
                    </h1>
                </header>

                <section className="mt-[clamp(3rem,10vh,7rem)]">
                    <h2 className="mb-5 text-[clamp(1.7rem,4vw,2.5rem)] font-bold">
                        App Information
                    </h2>

                    <div className="border-t-[3px] border-black">

                        <div className="grid min-h-[clamp(5.5rem,15vh,8rem)] grid-cols-[clamp(3rem,10vw,6rem)_minmax(0,1fr)] items-center gap-3 border-b-[3px] border-black py-3 sm:gap-5">
                            <span className="flex h-[clamp(3rem,7vw,5rem)] w-[clamp(3rem,7vw,5rem)] items-center justify-center rounded-full bg-black text-[clamp(2rem,5vw,3rem)] font-bold text-[#C42B40]">
                                i
                            </span>

                            <span className="flex flex-col">
                                <span className="text-[clamp(1.2rem,3vw,2rem)] font-bold">
                                    Version
                                </span>
                                <span className="text-[clamp(1rem,2.5vw,1.5rem)]">
                                    v1.4.2
                                </span>
                            </span>
                        </div>

                        {items.map(item => (
                            <button
                                key={item.title}
                                type="button"
                                onClick={item.onClick}
                                className="grid min-h-[clamp(6rem,16vh,8.5rem)] w-full grid-cols-[clamp(3rem,10vw,6rem)_minmax(0,1fr)_2rem] items-center gap-3 border-b-[3px] border-black py-3 text-left sm:gap-5"
                            >
                                <span className="flex h-[clamp(3rem,7vw,5rem)] w-[clamp(3rem,7vw,5rem)] items-center justify-center">
                                    {item.icon}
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

export default About
