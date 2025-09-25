export default function PPF() {
  return (
    <section className="container py-16">
      <h1 className="text-4xl font-bold">Precision Pipeline Framework™</h1>
      <p className="mt-4 text-lg">
        Outbound that aligns with SaaS economics. We design for pipeline contribution and CAC payback, not screenshots.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border p-6">
          <h2 className="text-xl font-semibold">Right Offer</h2>
          <p className="mt-2 text-gray-700 text-sm">
            Offers engineered to move the metric your buyer owns: pipeline coverage, quota attainment, CAC payback. We test value props, proof, and friction (risk reversal) quickly.
          </p>
        </div>
        <div className="rounded-2xl border p-6">
          <h2 className="text-xl font-semibold">Right Person</h2>
          <p className="mt-2 text-gray-700 text-sm">
            Enriched targeting by role and ownership, product usage, tech stack, and buying committee mapping. Messages adapt to who actually feels the pain.
          </p>
        </div>
        <div className="rounded-2xl border p-6">
          <h2 className="text-xl font-semibold">Right Situation</h2>
          <p className="mt-2 text-gray-700 text-sm">
            Timing and triggers: new leader, hiring velocity, funding, tool changes, usage caps, renewal windows. Fewer sends, higher signal.
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-2xl border p-6">
        <h3 className="text-lg font-semibold">PPF deliverables</h3>
        <ul className="mt-3 list-disc pl-5 space-y-1 text-gray-700 text-sm">
          <li>ICP brief + offer hierarchy</li>
          <li>Messaging trees per role</li>
          <li>Buying-committee map</li>
          <li>Trigger playbook & lane selection</li>
          <li>Metrics: from reply rate → Opportunity creation</li>
        </ul>
      </div>
    </section>
  )
}
