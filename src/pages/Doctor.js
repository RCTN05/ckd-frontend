import { useState, useEffect } from "react";

const API = process.env.REACT_APP_API_URL + "/api";

export default function Doctor() {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [ckd, setCkd] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAll = async () => {
    setError("");
    try {
      const [dRes, pRes, cRes] = await Promise.all([
        fetch(`${API}/doctors`),
        fetch(`${API}/patients`),
        fetch(`${API}/ckd`),
      ]);

      const d = dRes.ok ? await dRes.json() : [];
      const p = pRes.ok ? await pRes.json() : [];
      const c = cRes.ok ? await cRes.json() : [];

      setDoctors(Array.isArray(d) ? d : []);
      setPatients(Array.isArray(p) ? p : []);
      setCkd(Array.isArray(c) ? c : []);
    } catch (err) {
      setError("Cannot reach backend. Make sure the server is running on port 4000.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 10000);
    return () => clearInterval(interval);
  }, []);

  const getStageColor = (stage) => {
    if (stage === 1 || stage === "1") return "bg-green-500";
    if (stage === 2 || stage === "2") return "bg-teal-500";
    if (stage === 3 || stage === "3") return "bg-yellow-500";
    return "bg-red-500";
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-teal-600 text-lg animate-pulse">Loading dashboard...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-1">
        <h1 className="text-3xl font-bold text-teal-600">⚕ Doctor's Dashboard</h1>
        <button
          onClick={fetchAll}
          className="flex items-center gap-1 text-sm text-teal-600 border border-teal-300 px-3 py-1.5 rounded-lg hover:bg-teal-50 transition"
        >
          🔄 Refresh
        </button>
      </div>
      <p className="text-gray-500 mb-6">View CKD stages, recommendations, and treatment plans</p>

      {/* ERROR BANNER */}
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {[
          { label: "Total Doctors",       value: doctors.length,  icon: "🩺" },
          { label: "Total Patients",      value: patients.length, icon: "👥" },
          { label: "Active Assessments",  value: ckd.length,      icon: "📊" },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex justify-between items-center">
            <div>
              <p className="text-gray-500 text-sm mb-1">{s.label}</p>
              <h2 className="text-3xl font-bold text-gray-800">{s.value}</h2>
            </div>
            <span className="text-3xl">{s.icon}</span>
          </div>
        ))}
      </div>

      {/* DOCTORS TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Registered Nephrologists</h2>
          <span className="text-xs bg-teal-100 text-teal-700 px-2 py-1 rounded-full font-medium">
            {doctors.length} registered
          </span>
        </div>

        {doctors.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <div className="text-4xl mb-2">🩺</div>
            <p>No doctors registered yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                  <th className="px-4 py-3 rounded-l-lg">#</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Specialization</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3 rounded-r-lg">License</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {doctors.map((d, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                    <td className="px-4 py-3 font-medium text-gray-800">{d.name || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{d.specialization || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{d.email || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{d.phone || "—"}</td>
                    <td className="px-4 py-3">
                      <span className="bg-teal-50 text-teal-700 text-xs px-2 py-1 rounded font-mono">
                        {d.license || "—"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* PATIENTS TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Registered Patients</h2>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
            {patients.length} patients
          </span>
        </div>

        {patients.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <div className="text-4xl mb-2">👥</div>
            <p>No patients registered yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                  <th className="px-4 py-3 rounded-l-lg">#</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">MRN</th>
                  <th className="px-4 py-3">Age</th>
                  <th className="px-4 py-3">Gender</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3 rounded-r-lg">Diagnosis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {patients.map((p, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                    <td className="px-4 py-3 font-medium text-gray-800">{p.name || "—"}</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">{p.mrn || "—"}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{p.age || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{p.gender || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{p.contact || p.phone || "—"}</td>
                    <td className="px-4 py-3">
                      {p.diagnosis ? (
                        <span className="bg-orange-50 text-orange-700 text-xs px-2 py-1 rounded">
                          {p.diagnosis}
                        </span>
                      ) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* CKD ASSESSMENTS TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Patient CKD Stages & Assessments</h2>
          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium">
            {ckd.length} records
          </span>
        </div>

        {ckd.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <div className="text-4xl mb-2">📊</div>
            <p>No assessments yet.</p>
            <p className="text-xs mt-1">Technician must enter patient vitals first.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                  <th className="px-4 py-3 rounded-l-lg">#</th>
                  <th className="px-4 py-3">Patient</th>
                  <th className="px-4 py-3">MRN</th>
                  <th className="px-4 py-3">Stage</th>
                  <th className="px-4 py-3">eGFR</th>
                  <th className="px-4 py-3">Creatinine</th>
                  <th className="px-4 py-3">BP</th>
                  <th className="px-4 py-3">Dialysis</th>
                  <th className="px-4 py-3 rounded-r-lg">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ckd.map((c, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                    <td className="px-4 py-3 font-medium text-gray-800">{c.patient || c.name || "—"}</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">{c.mrn || "—"}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-white text-xs px-2 py-1 rounded-full font-medium ${getStageColor(c.stage)}`}>
                        Stage {c.stage}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{c.egfr ?? "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{c.creatinine ?? "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{c.bp || "—"}</td>
                    <td className="px-4 py-3">
                      {c.dialysis ? (
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          c.dialysis === "Yes" || c.dialysis === true
                            ? "bg-red-50 text-red-600"
                            : "bg-green-50 text-green-600"
                        }`}>
                          {c.dialysis}
                        </span>
                      ) : "—"}
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{c.date || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}