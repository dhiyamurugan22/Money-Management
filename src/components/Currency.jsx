
import { useState } from 'react'

const currencies = [
    { name: 'US Dollar', code: 'USD', symbol: '$' },
    { name: 'Euro', code: 'EUR', symbol: '€' },
    { name: 'British Pound', code: 'GBP', symbol: '£' },
    { name: 'Japanese Yen', code: 'JPY', symbol: '¥' },
    { name: 'Indian Rupee', code: 'INR', symbol: '₹' },
]

function Currency({ onBack, selectedCurrency = 'USD', onSelect }) {
    const [selected, setSelected] = useState(selectedCurrency)

    function handleSelect(code) {
        setSelected(code)
        onSelect?.(code)
    }

    return (
        <main className="h-dvh w-full overflow-hidden bg-[#E03C54] px-5 py-5 text-black sm:px-8 sm:py-8">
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

                    <h1 className="ml-14 text-[clamp(2rem,5vw,3.5rem)] font-bold sm:ml-20">
                        Currency
                    </h1>
                </header>

                <section className="mt-[clamp(2rem,7vh,5rem)]">
                    <h2 className="mb-3 text-[clamp(1.7rem,4.5vw,3rem)] font-bold">
                        Select Currency
                    </h2>

                    <div className="border-t-[3px] border-black">
                        {currencies.map(currency => {
                            const isSelected = selected === currency.code

                            return (
                                <button
                                    key={currency.code}
                                    type="button"
                                    onClick={() => handleSelect(currency.code)}
                                    aria-pressed={isSelected}
                                    className="grid min-h-[clamp(5.5rem,13vh,8.5rem)] w-full grid-cols-[clamp(4rem,15vw,7rem)_minmax(0,1fr)_2.5rem] items-center gap-3 border-b-[3px] border-black py-2 text-left sm:gap-5"
                                >
                                    <span className="flex h-[clamp(4rem,11vh,6rem)] w-[clamp(4rem,11vh,6rem)] items-center justify-center rounded-full bg-black text-[clamp(2.5rem,7vw,4rem)] font-bold text-[#E03C54]">
                                        {currency.symbol}
                                    </span>

                                    <span className="flex min-w-0 flex-col">
                                        <span className="text-[clamp(1.1rem,3.5vw,2.5rem)] font-bold">
                                            {currency.name}
                                        </span>
                                        <span className="text-[clamp(1rem,3vw,2rem)]">
                                            {currency.code}
                                        </span>
                                    </span>

                                    <span className="flex justify-end">
                                        {isSelected && (
                                            <svg
                                                viewBox="0 0 32 32"
                                                className="h-9 w-9 sm:h-12 sm:w-12"
                                                fill="none"
                                                stroke="black"
                                                strokeWidth="3.5"
                                                strokeLinecap="square"
                                                strokeLinejoin="miter"
                                            >
                                                <path d="M4 16 L13 25 L29 7" />
                                            </svg>
                                        )}
                                    </span>
                                </button>
                            )
                        })}
                    </div>
                </section>
            </div>
        </main>
    )
}

export default Currency
