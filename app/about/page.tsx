"use client"

import React, { useState } from "react"

export default function About() {
  type TabKey = "Mission" | "Vision" | "States"

  const [activeTab, setActiveTab] = useState<TabKey>("Mission")

  // Use React.ReactNode instead of JSX.Element
  const tabs: Record<TabKey, React.ReactNode> = {
    Mission: (
      <p className="text-gray-300 mt-4">
        NYXION CORE is a sovereign ecosystem designed to integrate AI, cybersecurity, and resilience.
      </p>
    ),
    Vision: (
      <p className="text-gray-300 mt-4">
        Our vision is to empower enterprises and communities with secure, scalable, and ethical technology.
      </p>
    ),
    States: (
      <ul className="mt-4 space-y-2 text-gray-300">
        <li>Academic: Certifications and learning</li>
        <li>Business: Subsidiaries and ecosystem growth</li>
        <li>Adventure: Monthly explorations and events</li>
        <li>Sensitive: Insurance and wealth security</li>
        <li>Restricted: Advanced prototypes and defense modules</li>
      </ul>
    ),
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-16">
      <section className="text-center mb-12">
        <h1 className="text-5xl font-extrabold">About NYXION CORE</h1>
      </section>

      <section className="max-w-4xl mx-auto">
        <div className="flex justify-center gap-6 mb-8">
          {Object.keys(tabs).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as TabKey)}
              className={`px-4 py-2 rounded-lg transition ${
                activeTab === tab
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="bg-gray-800 p-8 rounded-lg shadow-lg transition duration-500">
          {tabs[activeTab]}
        </div>
      </section>
    </div>
  )
}
