"use client";

import React, { useState } from "react";

type TabKey = "Mission" | "Vision" | "States";

export default function Page() {
  const [activeTab, setActiveTab] = useState<TabKey>("Mission");

  const tabs: Record<TabKey, React.ReactNode> = {
    Mission: (
      <p className="text-gray-300 mt-4">
        Our mission is to pioneer a shockwave ecosystem that empowers communities
        through technology, education, and sustainable growth.
      </p>
    ),
    Vision: (
      <p className="text-gray-300 mt-4">
        We envision a shockwave ecosystem that transforms the status quo through
        innovation and philanthropy.
      </p>
    ),
    States: (
      <ul className="mt-4 space-y-2 text-gray-300">
        <li>
          <span className="text-indigo-400 font-semibold">Academic:</span>{" "}
          Certifications and learning.
        </li>
        <li>
          <span className="text-indigo-400 font-semibold">Business:</span>{" "}
          Subsidiaries and ecosystem growth.
        </li>
        <li>
          <span className="text-indigo-400 font-semibold">Adventure:</span>{" "}
          Monthly explorations and events.
        </li>
        <li>
          <span className="text-indigo-400 font-semibold">Sensitive:</span>{" "}
          Insurance and wealth security.
        </li>
        <li>
          <span className="text-indigo-400 font-semibold">Restricted:</span>{" "}
          Advanced prototypes and defense modules.
        </li>
      </ul>
    ),
  };

  // ✅ Explicitly typed array of tab keys
  const tabKeys: TabKey[] = ["Mission", "Vision", "States"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white px-6 py-16">
      <section className="text-center mb-12">
        <h1 className="text-5xl font-extrabold">About NYXION CORE</h1>
      </section>

      <section className="max-w-4xl mx-auto">
        <div className="flex justify-center gap-6 mb-8">
          {tabKeys.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)} // ✅ no casting needed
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
  );
}

