
function PrivacyPolicy({ onBack }) {
    const sections = [
        {
            title: '1. Data We Store',
            description:
                'We keep your username, email, account settings, transaction records, and lending/borrowing records to make Gurl Math work.',
        },
        {
            title: '2. Income & Expenses',
            description:
                'All transaction records you log are stored securely on your account.',
        },
        {
            title: '3. Lending & Borrowing',
            description:
                'Your lending and borrowing records are accessible only through your account.',
        },
        {
            title: '4. Backend Storage',
            description:
                'We use Supabase, a secure cloud platform, to store and manage your data.',
        },
        {
            title: '5. Account Deletion',
            description:
                'Deletions remove associated personal data according to our deletion processes and retention requirements.',
        },
    ]

    return (
        <main className="h-dvh w-full overflow-y-auto bg-[#C62B3F] px-5 py-5 text-black sm:px-8 sm:py-8">
            <div className="mx-auto min-h-full w-full max-w-[1000px]">

                <header className="flex items-center gap-5 border-b-[3px] border-black pb-5">
                    <button
                        type="button"
                        onClick={onBack}
                        aria-label="Go back"
                        className="shrink-0"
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
                        Privacy Policy
                    </h1>
                </header>

                <section>
                    {sections.map((section) => (
                        <article
                            key={section.title}
                            className="border-b-[3px] border-black px-2 py-5 sm:py-6"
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

export default PrivacyPolicy
