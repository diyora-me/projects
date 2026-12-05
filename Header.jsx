
export default function Header({ lang, setLang, dark, toggleTheme }) {

    return (
        <header className={`flex flex-wrap items-center justify-between gap-4 px-6 py-5 text-white transition-colors duration-300 md:px-16 ${dark ? "bg-zinc-950" : "bg-amber-950"
            }`}>

            <h2 className="text-2xl font-bold">Travel.</h2>

            <nav className="flex gap-5 text-sm md:gap-8 md:text-base">
                <a href="#" className="hover:text-amber-300">
                    {lang === "en" ? "Home" : lang === "ru" ? "Главная" : "Bosh sahifa"}
                </a>

                <a href="#towns" className="hover:text-amber-300">
                    {lang === "en" ? "Towns" : lang === "ru" ? "Города" : "Shaharlar"}
                </a>

                <a href="#footer" className="hover:text-amber-300">
                    {lang === "en" ? "Contact" : lang === "ru" ? "Контакты" : "Aloqa"}
                </a>
            </nav>

            <div className="flex shrink-0 gap-2">

                {["en", "ru", "uz"].map((item) => (
                    <button
                        key={item}
                        onClick={() => setLang(item)}
                        className={`rounded-md border px-4 py-2 transition ${lang === item
                            ? "border-amber-300 bg-amber-300 text-black"
                            : "border-white hover:bg-white hover:text-black"
                            }`}
                    >
                        {item.toUpperCase()}
                    </button>
                ))}

                <button
                    onClick={toggleTheme}
                    className="rounded-md border border-white px-4 py-2 transition hover:bg-white hover:text-black"
                >
                    {dark ? "Light" : "Dark"}
                </button>

            </div>

        </header>
    )
}
