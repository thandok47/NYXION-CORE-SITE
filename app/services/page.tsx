export default function Services() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white px-6 py-16">
      {/* Header */}
      <section className="text-center mb-12">
        <h1 className="text-5xl font-extrabold">Our Services</h1>
        <p className="mt-4 text-xl text-gray-400">
          NYXION CORE provides enterprise security, compliance, and social impact solutions.
        </p>
      </section>

      {/* Services Grid */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <ServiceCard
          title="Cybersecurity"
          desc="Incident response, IDS/SIEM, and secure architecture."
          link="/services/cybersecurity"
        />
        <ServiceCard
          title="Compliance"
          desc="Governance, risk, and legal frameworks for enterprises."
          link="/services/compliance"
        />
        <ServiceCard
          title="Community Outreach"
          desc="NGO/NPO partnerships and municipal resilience projects."
          link="/services/outreach"
        />
        <ServiceCard
          title="AI Integration"
          desc="Deploying sovereign AI solutions for enterprises."
          link="/services/ai"
        />
        <ServiceCard
          title="Training"
          desc="Upskilling teams with TryHackMe and Coursera modules."
          link="/services/training"
        />
      </section>
    </main>
  )
}

// ✅ Typed reusable ServiceCard component
type ServiceCardProps = {
  title: string
  desc: string
  link: string
}

function ServiceCard({ title, desc, link }: ServiceCardProps) {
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
