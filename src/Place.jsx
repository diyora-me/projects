
export default function Place({ place, onChoose, lang }) {
    return (
        <div className="rounded-xl bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

            <h2 className="mb-4 text-5xl">{place.emoji}</h2>

            <h3 className="mb-3 text-xl font-bold">
                {lang === "en"
                    ? place.name
                    : lang === "ru"
                        ? place.ru
                        : place.uz}
            </h3>

            <p className="mb-4 min-h-12 text-sm text-gray-500">
                {lang === "en"
                    ? place.text
                    : lang === "ru"
                        ? place.textRu
                        : place.textUz}
            </p>

            <h3 className="mb-4 text-xl font-bold">
                {place.price} $
            </h3>

            <button
                onClick={() => onChoose(place)}
                className="rounded-lg bg-[#8d775a] px-7 py-3 text-white transition hover:bg-[#66533d]"
            >
                {lang === "en"
                    ? "Choose"
                    : lang === "ru"
                        ? "Выбрать"
                        : "Tanlash"}
            </button>
        </div>
    )
}
