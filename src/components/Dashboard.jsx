
import { useState } from 'react'

const months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December',
]

const initialCategories = [
    { id: 1, name: 'Entertainment', color: '#16A6A1' },
    { id: 2, name: 'Transport', color: '#F28C28' },
    { id: 3, name: 'Food', color: '#2878D0' },
    { id: 4, name: 'Shopping', color: '#E33C42' },
    { id: 5, name: 'Rent', color: '#853FAD' },
]

const availableColors = [
    '#16A6A1', '#F28C28', '#2878D0', '#E33C42',
    '#853FAD', '#E0A52B', '#47945A', '#A34C83',
]

function Dashboard({ expenses = [], onProfile, onSettings }) {
    const [categories, setCategories] = useState(initialCategories)
    const [selectedMonth, setSelectedMonth] = useState(
        months[new Date().getMonth()]
    )

    const categoryTotals = categories.map(category => {
        const amount = expenses
            .filter(expense =>
                expense.categoryId === category.id &&
                expense.month === selectedMonth
            )
            .reduce(
                (total, expense) => total + Number(expense.amount || 0),
                0
            )

        return { ...category, amount }
    })

    const totalExpenses = categoryTotals.reduce(
        (total, category) => total + category.amount,
        0
    )

    const chartCategories = categoryTotals.filter(
        category => category.amount > 0
    )

    let currentAngle = 0

    const pieBackground = chartCategories.length
        ? `conic-gradient(${chartCategories.map(category => {
            const percentage = category.amount / totalExpenses * 100
            const start = currentAngle
            currentAngle += percentage
            return `${category.color} ${start}% ${currentAngle}%`
        }).join(', ')})`
        : '#E03C54'

    let labelAngle = 0

    const labels = chartCategories.map(category => {
        const percentage = category.amount / totalExpenses * 100
        const middleAngle = (labelAngle + percentage / 2) * 3.6 - 90
        labelAngle += percentage

        const radians = middleAngle * Math.PI / 180

        return {
            id: category.id,
            percentage,
            x: 50 + 31 * Math.cos(radians),
            y: 50 + 31 * Math.sin(radians),
        }
    })

    function addCategory() {
        const name = prompt('Enter category name:')
        if (!name?.trim()) return

        if (categories.some(
            category => category.name.toLowerCase() === name.trim().toLowerCase()
        )) {
            alert('This category already exists.')
            return
        }

        setCategories(previous => [
            ...previous,
            {
                id: Date.now(),
                name: name.trim(),
                color: availableColors[previous.length % availableColors.length],
            },
        ])
    }

    function editCategory(id) {
        const category = categories.find(item => item.id === id)
        const name = prompt('Edit category name:', category.name)

        if (!name?.trim()) return

        if (categories.some(
            item => item.id !== id &&
                item.name.toLowerCase() === name.trim().toLowerCase()
        )) {
            alert('This category already exists.')
            return
        }

        setCategories(previous =>
            previous.map(item =>
                item.id === id ? { ...item, name: name.trim() } : item
            )
        )
    }

    function deleteCategory(id) {
        const category = categories.find(item => item.id === id)

        if (!window.confirm(`Delete ${category.name}?`)) return

        setCategories(previous =>
            previous.filter(item => item.id !== id)
        )
    }

    return (
        <main className="h-dvh w-full overflow-hidden bg-[#E03C54] px-4 py-3 text-black sm:px-6 sm:py-5">
            <div className="mx-auto flex h-full w-full max-w-6xl flex-col">

                <header className="flex shrink-0 items-center justify-between">
                    <button type="button" aria-label="Home">
                        <svg
                            viewBox="0 0 24 24"
                            className="h-8 w-8 sm:h-10 sm:w-10"
                            fill="none"
                            stroke="black"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M3 10.5 12 3l9 7.5" />
                            <path d="M5.5 9.5V21h13V9.5" />
                            <path d="M9.5 21v-7h5v7" />
                        </svg>
                    </button>

                    <div className="flex items-center gap-4 sm:gap-6">

                        {/* Original Settings button */}
                        <button
                            type="button"
                            onClick={onSettings}
                            aria-label="Settings"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="h-8 w-8 sm:h-9 sm:w-9"
                                fill="none"
                                stroke="black"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.09a2 2 0 0 1 1 1.73v.5a2 2 0 0 1-1 1.73l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.73v-.5a2 2 0 0 1 1-1.73l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                        </button>

                        <button
                            type="button"
                            onClick={onProfile}
                            aria-label="My Profile"
                            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black text-sm font-bold sm:h-12 sm:w-12"
                        >
                            GM
                        </button>
                    </div>
                </header>

                <section className="mt-4 flex shrink-0 items-center justify-between sm:mt-6">
                    <h1 className="text-2xl font-bold sm:text-4xl">
                        Monthly Analysis
                    </h1>

                    <select
                        value={selectedMonth}
                        onChange={event => setSelectedMonth(event.target.value)}
                        aria-label="Select month"
                        className="max-w-[125px] border-2 border-black bg-transparent px-2 py-1 text-sm font-bold outline-none sm:max-w-none sm:px-4 sm:py-2 sm:text-base"
                    >
                        {months.map(month => (
                            <option key={month} value={month}>
                                {month}
                            </option>
                        ))}
                    </select>
                </section>

                <section className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 py-3 lg:flex-row lg:gap-16">

                    <div className="flex min-h-0 flex-1 items-center justify-center">
                        <div
                            className="relative aspect-square w-[min(58vw,30vh,250px)] shrink-0 rounded-full border-[3px] border-black sm:w-[min(45vw,42vh,340px)] lg:w-[min(42vw,55vh,430px)]"
                            style={{ background: pieBackground }}
                        >
                            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                                {labels.map(item => (
                                    <text
                                        key={item.id}
                                        x={item.x}
                                        y={item.y}
                                        textAnchor="middle"
                                        dominantBaseline="middle"
                                        fill="white"
                                        fontSize="5"
                                        fontWeight="bold"
                                    >
                                        {Math.round(item.percentage)}%
                                    </text>
                                ))}
                            </svg>
                        </div>
                    </div>

                    <div className="flex w-full min-h-0 shrink-0 flex-col lg:w-[320px]">
                        <div className="grid grid-cols-2 gap-x-3 gap-y-2 sm:gap-x-5 sm:gap-y-3 lg:grid-cols-1 lg:gap-y-6">
                            {categoryTotals.map(category => {
                                const percentage = totalExpenses > 0
                                    ? category.amount / totalExpenses * 100
                                    : 0

                                return (
                                    <div key={category.id} className="flex min-w-0 items-center gap-2">
                                        <span
                                            className="h-3 w-3 shrink-0 border border-black sm:h-4 sm:w-4"
                                            style={{ backgroundColor: category.color }}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => editCategory(category.id)}
                                            className="min-w-0 flex-1 truncate text-left text-xs font-bold sm:text-base"
                                        >
                                            {category.name}
                                        </button>

                                        <span className="shrink-0 text-xs font-bold sm:text-sm">
                                            {Math.round(percentage)}%
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => deleteCategory(category.id)}
                                            aria-label={`Delete ${category.name}`}
                                            className="shrink-0 text-xs font-bold"
                                        >
                                            ×
                                        </button>
                                    </div>
                                )
                            })}
                        </div>

                        <button
                            type="button"
                            onClick={addCategory}
                            className="mt-3 self-start border-2 border-black px-3 py-1 text-sm font-bold sm:mt-4 sm:px-4 sm:py-2"
                        >
                            + Add Category
                        </button>
                    </div>
                </section>

                <footer className="flex shrink-0 items-center justify-around pb-2 pt-2 sm:pb-4">
                    <button
                        type="button"
                        aria-label="Add Income"
                        className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-black text-3xl sm:h-16 sm:w-16 sm:text-5xl"
                    >
                        +
                    </button>

                    <button
                        type="button"
                        aria-label="Add Expense"
                        className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-black text-3xl sm:h-16 sm:w-16 sm:text-5xl"
                    >
                        −
                    </button>

                    <button
                        type="button"
                        aria-label="Lending and Borrowing"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] border-black sm:h-16 sm:w-16"
                    >
                        <svg
                            viewBox="0 0 40 40"
                            className="h-8 w-8 sm:h-9 sm:w-9"
                            fill="none"
                            stroke="black"
                            strokeWidth="2.2"
                            strokeLinecap="square"
                            strokeLinejoin="miter"
                        >
                            <path d="M7 16 L15 8 M8 8 H15 V15" />
                            <path d="M33 24 L25 32 M32 32 H25 V25" />
                            <path d="M14 26 L26 14" />
                        </svg>
                    </button>
                </footer>

            </div>
        </main>
    )
}

export default Dashboard
