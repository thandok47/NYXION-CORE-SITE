export default function HealthcareSolutions() {
  return (
    <main className="min-h-screen bg-gray-900 text-white px-6 py-16">
      <header className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-extrabold">Healthcare Solutions</h1>
        <p className="text-gray-300 mt-4">
          Secure diagnostics, patient data protection, and rural clinic support.
        </p>
        <a href="/contact" className="inline-block mt-6 bg-indigo-500 text-white px-6 py-3 rounded-lg">
          Request Assessment
        </a>
      </header>
      <section className="max-w-5xl mx-auto space-y-8">
        <h2 className="text-2xl font-bold text-indigo-400 mb-2">What We Deliver</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>AI diagnostics</li>
          <li>Secure patient records</li>
          <li>Clinic support platforms</li>
          <li>Compliance mapping</li>
          <li>Incident playbooks</li>
          <li>Optional managed service</li>
        </ul>
      </section>
    </main>
  )
}
