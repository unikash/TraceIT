import React, { useState } from 'react';
import { timelineReconstructionApi } from '../api/api';

export default function TimelineReconstruction() {
  const [files, setFiles] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  const handleUpload = async () => {
    if (files.length === 0) return alert('Select files first');
    setLoading(true);

    const formData = new FormData();
    for (const file of files) {
      formData.append('files', file);
    }

    try {
      const data = await timelineReconstructionApi(formData);
      setTimeline(data.timeline);
    } catch (error) {
      alert('Failed to fetch timeline');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Timeline Reconstruction Tool</h1>

      <input
        type="file"
        multiple
        onChange={handleFileChange}
        className="mb-4"
      />
      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Upload & Build Timeline'}
      </button>

      <div className="mt-6">
        {timeline.length === 0 ? (
          <p>No timeline events to show.</p>
        ) : (
          <ul className="space-y-2">
            {timeline.map((event, idx) => (
              <li key={idx} className="border p-2 rounded shadow-sm">
                <strong>{event.event}</strong> —{' '}
                {new Date(event.timestamp).toLocaleString()} — {event.file}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
