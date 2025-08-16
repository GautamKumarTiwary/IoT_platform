import React from 'react'


const dashboards = [
  {
    name: "MySQL",
    url: "http://localhost:3000/d/bepgflfr72pdsc/mysql?orgId=1&refresh=10s",
  },
  {
    name: "Prometheus",
    url: "http://localhost:3000/d/3e16b211-bfb5-4645-b527-dbf6d3430fe9/prometheus?orgId=1&refresh=10s",
  },
  {
    name: "cAdvisor",
    url: "http://localhost:3000/d/pMEd7m0Mz/cadvisor-exporter?orgId=1&refresh=10s&var-host=$__all&var-container=$__all",
  },
  {
    name: "Docker",
    url: "http://localhost:3000/d/beoqc98tltz40a/docker?orgId=1&refresh=10s",
  },
  {
    name: "QuestDB",
    url: "http://localhost:3000/d/893cde04-3fc8-4584-b4d5-d89de2906095/questdb?orgId=1&refresh=10s",
  },
  {
    name: "API Gateway",
    url: "http://localhost:3000/d/46dd722b-9a51-41e8-b6d5-b9e2cea42ac5/api-gateways?orgId=1&refresh=10s",
  },
];

export default function GrafanaDashboard() {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Grafana Dashboard Links
      </h1>

      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {dashboards.map((dashboard) => (
          <button
            key={dashboard.name}
            onClick={() => window.open(dashboard.url, "_blank")}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition duration-200"
          >
            {dashboard.name} Dashboard
          </button>
        ))}
      </div>

      <div className="space-y-16">
        {dashboards.map((dashboard) => (
          <div key={dashboard.name}>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              {dashboard.name} Overview
            </h2>
            <iframe
              src={dashboard.url}
              width="100%"
              height="800"
              frameBorder="0"
              className="rounded-lg shadow-lg"
              title={`${dashboard.name} Dashboard`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}


