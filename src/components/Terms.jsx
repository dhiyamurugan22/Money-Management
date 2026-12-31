function Terms({ onBack }) {
    const sections = [
        {
            title: 'Agreement to Terms',
            description:
                'By using Gurl Math, you agree to these terms. You can review them anytime. If you do not agree, please do not use the app.',
        },
        {
            title: 'Privacy & Data',
            description:
                'We protect your data under our Privacy Policy. Your transaction details are private and secured with account-level access controls.',
        },
        {
            title: 'Account Usage',
            description:
                'You are responsible for keeping your account secure. Use this app only for lawful financial tracking.',
        },
        {
            title: 'Changes to Terms',
            description:
                'We may update these terms at any time. Continuing to use the app means you accept any changes.',
        },
    ]

    return (
        <main className="h-dvh w-full overflow-y-auto bg-[#C62B40] px-5 text-black sm:px-8">
            <div className="mx-auto min-h-full w-full max-w-[1000px]">

                <header className="flex h-24 items-center gap-5 border-b-2 border-black">
                    <button
                        type="button"
                        onClick={onBack}
                        aria-label="Go back"
                    >
                        <svg
                            viewBox="0 0 32 32"
                            className="h-9 w-9"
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
                        Terms of Service
                    </h1>
                </header>

                <section className="pt-5">
                    {sections.map((section) => (
                        <article
                            key={section.title}
                            className="border-b-2 border-black py-5"
                        >
                            <h2 className="mb-3 text-[clamp(1.4rem,3.5vw,2.2rem)] font-bold">
                                {section.title}
                            </h2>

                            <p className="text-[clamp(1rem,2.5vw,1.7rem)] leading-snug">
                                {section.description}
                            </p>
                        </article>
                    ))}
                </section>

            </div>
        </main>
    )
}

export default Terms