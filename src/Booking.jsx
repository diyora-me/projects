import React from 'react'

export default function Booking() {
    return (
        <div>
            {selected && (
                <div className="details">
                    <h2>{selected.emoji} {selected.name}</h2>
                    <p>{selected.text}</p>
                    <h3>Cost: {selected.price} ( Only for 1)</h3>

                    <div className="form">
                        <input type="text" placeholder="Add name" value={name} onChange={(e) => setName(e.target.value)} />
                        <input type="text" placeholder="Tel number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                        <input type="number" min="1" placeholder="How many people" value={count} onChange={(e) => setCount(Number(e.target.value))} />
                    </div>

                    <h3>Totally: {selected.price * count}</h3>
                    <button onClick={book}>Add</button>
                </div>
            )}
        </div>
    )
}
