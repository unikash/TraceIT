// React Component (Frontend)
import React, { useState } from 'react';
import axios from 'axios';

const EvidenceExplorer = () => {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setPreviews(selectedFiles.map(file => URL.createObjectURL(file)));
  };

  const handleUpload = async () => {
  const formData = new FormData();
  files.forEach(file => formData.append('evidence', file));

  try {
    const response = await axios.post('http://localhost:5000/api/evidence/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
    alert('Upload successful!');
  } catch (error) {
    alert('Upload failed.');
    console.error(error);
  }
};


  return (
    <div className="p-4 max-w-xl mx-auto bg-white shadow rounded">
      <h1 className="text-xl font-bold mb-4">Evidence Explorer</h1>
      <input type="file" multiple onChange={handleFileChange} className="mb-4" />
      <button onClick={handleUpload} className="bg-blue-500 text-white px-4 py-2 rounded">Upload</button>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {previews.map((src, index) => (
          <div key={index}>
            <img src={src} alt="preview" className="w-full h-32 object-cover rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvidenceExplorer;
