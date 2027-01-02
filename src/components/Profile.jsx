
function Profile({
    onBack,
    onPersonalInformation,
    name = 'Dhiya Murugan',
    email = 'dhiyamurugan2008@gmail.com',
}) {
    const menuItems = [
        {
            label: 'Personal Information',
            action: onPersonalInformation,
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <circle cx="24" cy="13" r="9" />
                    <path d="M5 43c0-11 7-17 19-17s19 6 19 17v2H5z" />
                </svg>
            ),
        },
        {
            label: 'Email Address',
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <rect x="3" y="8" width="42" height="32" rx="4" />
                    <path d="M5 11L24 26 43 11" fill="none" stroke="#E03C54" strokeWidth="3" />
                </svg>
            ),
        },
        {
            label: 'Change Password',
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <path d="M13 20v-7a11 11 0 0 1 22 0v7h-6v-7a5 5 0 0 0-10 0v7z" />
                    <rect x="9" y="19" width="30" height="27" rx="5" />
                    <circle cx="24" cy="31" r="3" fill="#E03C54" />
                    <path d="M24 33v5" stroke="#E03C54" strokeWidth="3" />
                </svg>
            ),
        },
        {
            label: 'Log Out',
            icon: (
                <svg viewBox="0 0 48 48" fill="none" stroke="black" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 7H9v34h14" />
                    <path d="M20 24h24M35 15l9 9-9 9" />
                </svg>
            ),
        },
        {
            label: 'Delete Account',
            icon: (
                <svg viewBox="0 0 48 48" fill="black">
                    <path d="M7 11h34v5H7zM17 5h14l3 5H14z" />
                    <path d="M11 17h26l-2 28H13z" />
                    <path d="M20 22v17M28 22v17" stroke="#E03C54" strokeWidth="3" />
                </svg>
            ),
        },
    ]

    return (
        <main className="h-dvh w-full overflow-hidden bg-[#E03C54] px-5 py-3 text-black sm:px-8 sm:py-5">
            <div className="mx-auto flex h-full w-full max-w-[900px] flex-col">
                <header className="relative flex h-12 shrink-0 items-center justify-center">
                    <button
                        type="button"
                        onClick={onBack}
                        aria-label="Go back"
                        className="absolute left-0"
                    >
                        <svg viewBox="0 0 32 32"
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

                    <h1 className="text-[clamp(1.8rem,5vw,3.5rem)] font-bold">
                        My Profile
                    </h1>
                </header>

                <section className="flex shrink-0 flex-col items-center">
                    <div className="mt-3 flex h-[clamp(7rem,18vh,10rem)] w-[clamp(7rem,18vh,10rem)] items-center justify-center rounded-full border-[5px] border-black">
                        <span className="text-[clamp(2.8rem,8vw,4rem)] font-bold">
                            GM
                        </span>
                    </div>

                    <h2 className="mt-3 text-center text-[clamp(1.4rem,4vw,2.5rem)] font-bold">
                        {name}
                    </h2>

                    <p className="mt-1 max-w-full break-all text-center text-[clamp(0.85rem,2.8vw,1.5rem)]">
                        {email}
                    </p>
                </section>

                <section className="mt-[clamp(1rem,4vh,2rem)] flex min-h-0 flex-1 flex-col border-t-[3px] border-black">
                    {menuItems.map(item => (
                        <button
                            key={item.label}
                            type="button"
                            onClick={item.action}
                            className="grid min-h-0 flex-1 grid-cols-[clamp(2.5rem,8vw,4rem)_minmax(0,1fr)_2rem] items-center gap-3 border-b-[3px] border-black px-2 text-left sm:gap-5"
                        >
                            <span className="flex h-full items-center justify-center">
                                <span className="h-[clamp(1.8rem,5vh,3rem)] w-[clamp(1.8rem,5vh,3rem)]">
                                    {item.icon}
                                </span>
                            </span>

                            <span className="min-w-0 text-left text-[clamp(0.9rem,2.8vw,2rem)] font-bold">
                                {item.label}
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
                </section>
            </div>
        </main>
    )
}

export default Profile
