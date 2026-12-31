
function RateApp({ onBack }) {
    return (
        <main className="h-dvh w-full overflow-hidden bg-[#CF243C] px-6 py-8 text-black sm:px-10 sm:py-10">
            <div className="mx-auto flex h-full w-full max-w-[900px] flex-col">
                <header className="flex shrink-0 items-center gap-5 border-b-[3px] border-black pb-6">
                    <button
                        type="button"
                        onClick={onBack}
                        aria-label="Go back"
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

                    <h1 className="text-[clamp(2rem,6vw,4rem)] font-bold">
                        Rate App
                    </h1>
                </header>

                <section className="flex flex-1 flex-col items-center justify-center text-center">
                    <div className="flex w-full items-center justify-center gap-[clamp(0.5rem,3vw,1.5rem)]">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                                key={star}
                                viewBox="0 0 64 64"
                                className="h-[clamp(2.5rem,9vw,6rem)] w-[clamp(2.5rem,9vw,6rem)]"
                                fill="none"
                                stroke="black"
                                strokeWidth="3"
                                strokeLinejoin="round"
                            >
                                <path d="m32 5 8.3 17 18.7 2.7-13.5 13.2 3.2 18.6L32 47.7 15.3 56.5l3.2-18.6L5 24.7 23.7 22z" />
                            </svg>
                        ))}
                    </div>

                    <div className="mt-[clamp(5rem,12vh,9rem)] px-2">
                        <h2 className="text-[clamp(1.8rem,4.5vw,3rem)] font-bold">
                            Love Gurl Math?
                        </h2>

                        <p className="mx-auto mt-5 max-w-[700px] text-[clamp(1rem,2.8vw,1.8rem)] leading-relaxed">
                            Support us by sharing your thoughts!
                            We’d love to know how we can make
                            your financial logic even better.
                        </p>
                    </div>

                    <div className="mt-[clamp(4rem,10vh,7rem)] w-full">
                        <button
                            type="button"
                            disabled
                            className="w-full rounded-[clamp(1rem,3vw,2rem)] border-[3px] border-black/40 px-4 py-5 text-[clamp(1.1rem,3vw,2rem)] font-bold text-black/40"
                        >
                            Rate on the App Store
                        </button>

                        <p className="mt-6 text-[clamp(0.9rem,2.5vw,1.5rem)] italic">
                            App rating will be available after release.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    )
}

export default RateApp
