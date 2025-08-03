import React, { useEffect, useState } from "react";
import axios from "axios";

export default function SuspectProfiles() {
  const [suspects, setSuspects] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    alias: "",
    age: "",
    locations: "",
    associates: "",
    criminalHistory: "",
  });

  const fetchSuspects = async () => {
    const res = await axios.get("http://localhost:5000/api/suspects");
    setSuspects(res.data);
  };

  useEffect(() => {
    fetchSuspects();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/suspects", {
      ...formData,
      locations: formData.locations.split(",").map((loc) => loc.trim()),
      associates: formData.associates.split(",").map((a) => a.trim()),
    });
    fetchSuspects();
    setFormData({ name: "", alias: "", age: "", locations: "", associates: "", criminalHistory: "" });
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Suspect Profiling & Linking Tool</h1>

      <form onSubmit={handleSubmit} className="space-y-2 mb-6">
        <input className="border p-2 w-full" placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
        <input className="border p-2 w-full" placeholder="Alias" value={formData.alias} onChange={(e) => setFormData({...formData, alias: e.target.value})} />
        <input className="border p-2 w-full" placeholder="Age" value={formData.age} onChange={(e) => setFormData({...formData, age: e.target.value})} />
        <input className="border p-2 w-full" placeholder="Locations (comma-separated)" value={formData.locations} onChange={(e) => setFormData({...formData, locations: e.target.value})} />
        <input className="border p-2 w-full" placeholder="Associates (comma-separated)" value={formData.associates} onChange={(e) => setFormData({...formData, associates: e.target.value})} />
        <textarea className="border p-2 w-full" placeholder="Criminal History" value={formData.criminalHistory} onChange={(e) => setFormData({...formData, criminalHistory: e.target.value})}></textarea>
        <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">Add Suspect</button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {suspects.map((suspect) => (
          <div key={suspect.id} className="border p-4 rounded shadow space-y-2">
            <h2 className="font-semibold">{suspect.name} (Alias: {suspect.alias})</h2>
            <p>Age: {suspect.age}</p>
            <p>Locations: {suspect.locations.join(", ")}</p>
            <p>Associates: {suspect.associates.join(", ")}</p>
            <p>History: {suspect.criminalHistory}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
