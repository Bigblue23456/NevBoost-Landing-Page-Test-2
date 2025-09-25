export default function Pricing() {
  return (
    <section className="container py-16">
      <h1 className="text-4xl font-bold">Pricing & Risk Reversal</h1>
      <p className="mt-4">Simple structure that starts with proof, not promises — and we help engineer your <em>offer</em>, not just book calls.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border p-6">
          <h2 className="text-xl font-semibold">Pilot</h2>
          <p className="mt-2 text-sm text-gray-600">4–6 weeks to validate ICP, offer & lanes.</p>
          <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li>Offer engineering workshop</li>
            <li>Messages by role</li>
            <li>Lane + trigger tests</li>
          </ul>
        </div>

        <div className="rounded-2xl border p-6">
          <h2 className="text-xl font-semibold">Playbook</h2>
          <p className="mt-2 text-sm text-gray-600">Turn learnings into a repeatable system.</p>
          <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li>Offer hierarchy</li>
            <li>Committee map</li>
            <li>Reporting + governance</li>
          </ul>
        </div>

        <div className="rounded-2xl border p-6">
          <h2 className="text-xl font-semibold">Scale</h2>
          <p className="mt-2 text-sm text-gray-600">Expand lanes that create pipeline.</p>
          <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li>Capacity planning</li>
            <li>Quality controls</li>
            <li>Ongoing offer experiments</li>
          </ul>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border p-6 bg-white">
        <h3 className="text-lg font-semibold">Risk Reversal</h3>
        <p className="mt-2 text-sm text-gray-700">
          We’ll co-own the offer and show signal in the pilot — or we don’t ask you to scale. No long-term commitments until the data supports it.
        </p>
      </div>
    </section>
  )
}
