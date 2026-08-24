export default function Governance() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white px-6 py-16">
      {/* Header */}
      <section className="text-center mb-12">
        <h1 className="text-5xl font-extrabold">Governance</h1>
        <p className="mt-4 text-xl text-gray-400">
          NYXION CORE establishes strong governance, compliance, and legal frameworks to ensure resilience and trust.
        </p>
      </section>

      {/* Governance Grid */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <GovernanceCard
          title="Policies"
          desc="Operational policies guiding security, compliance, and resilience."
          link="/governance/policies"
        />
        <GovernanceCard
          title="Playbooks"
          desc="Incident response and workflow playbooks for enterprises."
          link="/governance/playbooks"
        />
        <GovernanceCard
          title="Legal Framework"
          desc="Contracts, compliance standards, and regulatory alignment."
          link="/governance/legal"
        />
        <GovernanceCard
          title="Risk Management"
          desc="Strategies for identifying, mitigating, and monitoring risks."
          link="/governance/risk"
        />
        <GovernanceCard
          title="Audit & Oversight"
          desc="Independent reviews and accountability mechanisms."
          link="/governance/audit"
        />
      </section>
    </main>
  )
}

// ✅ Typed reusable GovernanceCard component
type GovernanceCardProps = {
  title: string
  desc: string
  link: string
}

function GovernanceCard({ title, desc, link }: GovernanceCardProps) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:scale-105 transition transform duration-300">
      <h3 className="text-2xl font-bold text-indigo-400 mb-2">{title}</h3>
      <p className="text-gray-300 mb-4">{desc}</p>
      <a href={link} className="text-indigo-400 hover:text-indigo-200">
        Learn more →
      </a>
    </div>
  )
}
