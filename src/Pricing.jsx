import React from 'react'

export default function Pricing() {
    const plans = [
        { name: "Free", price: "$0", desc: "Start building your audience", features: ["One homepage", "Basic analytics", "Community support"] },
        { name: "Basic", price: "$15", desc: "Grow your audience", features: ["Everything in Free", "Email subscribers", "Advanced analytics"] },
        { name: "Complete", price: "$29", desc: "Get everything you need", features: ["Everything in Basic", "Unlimited subscribers", "Priority support"] }
    ]

    return (
        <div className="py-20 px-8 text-center">
            <h1 className="text-5xl font-bold">Choose Your Plan</h1>
            <p className="text-gray-400 mt-4">Find the right plan for your creator journey.</p>

            <div className="grid md:grid-cols-3 gap-7 max-w-6xl mx-auto mt-16">
                {plans.map((plan) => (
                    <div key={plan.name} className="bg-neutral-900 border border-neutral-700 rounded-2xl p-8 text-left">
                        <h2 className="text-2xl font-bold">{plan.name}</h2>
                        <p className="text-gray-400 mt-3">{plan.desc}</p>
                        <h1 className="text-5xl font-bold mt-8">{plan.price}<span className="text-lg text-gray-400"> /month</span></h1>
                        <button className="w-full bg-blue-600 rounded-lg py-3 mt-8">Get Started</button>
                        <ul className="mt-8 space-y-4">
                            {plan.features.map((feature) => (
                                <li key={feature}>✓ {feature}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    )
}
