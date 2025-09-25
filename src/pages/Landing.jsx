import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <section className="container py-20 md:py-28">
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Precision Pipeline for SaaS —<br/> Right Offer, Right Person, Right Situation.
        </h1>
        <p className="mt-5 text-lg text-gray-700">
          We build outbound that contributes to pipeline, not vanity metrics. Built for GTM leaders who care about ACV, CAC payback, quota attainment, and pipeline coverage.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/contact" className="btn btn-primary">Book a Discovery Call</Link>
          <Link to="/ppf" className="btn">Learn the PPF →</Link>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border p-6">
            <h3 className="font-semibold">Offer Engineering</h3>
            <p className="mt-2 text-sm text-gray-600">We co-design your outbound offer to align with buyer KPIs (pipeline coverage, CAC payback) so meetings aren’t “free”—they’re necessary.</p>
          </div>
          <div className="rounded-2xl border p-6">
            <h3 className="font-semibold">Buyer & Timing</h3>
            <p className="mt-2 text-sm text-gray-600">Target by role, ownership, tooling, and signals. Right Person + Right Situation > list size.</p>
          </div>
          <div className="rounded-2xl border p-6">
            <h3 className="font-semibold">Pipeline, Not Noise</h3>
            <p className="mt-2 text-sm text-gray-600">We measure contribution to opportunities and revenue, not “replies” for screenshots.</p>
          </div>
        </div>

        <div className="mt-16 rounded-2xl border p-6 bg-white">
          <h2 className="text-2xl font-bold">Why NevBoost over “spray & pray” agencies?</h2>
          <ul className="mt-4 list-disc pl-5 space-y-2 text-gray-700">
            <li>We diagnose ICP and <em>offers</em> before volume. Wrong offer = wasted time.</li>
            <li>We enrich targets and map the buying committee; no one-size-fits-all templates.</li>
            <li>We operate in sprints: Pilot → Playbook → Scale, with clear stop/keep/kill decisions.</li>
          </ul>
          <div className="mt-6">
            <Link to="/process" className="btn">See the process →</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
