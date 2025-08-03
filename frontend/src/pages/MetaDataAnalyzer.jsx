import React, { useState } from 'react';

function MetaDataAnalyzer() {
  const [file, setFile] = useState(null);
  const [metadata, setMetadata] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setError('');
    const selectedFile = e.target.files[0];
    if (!selectedFile) {
      setFile(null);
      setMetadata(null);
      return;
    }

    setFile(selectedFile);
    extractMetadata(selectedFile);
  };

  const extractMetadata = (file) => {
    // Basic metadata from the File API
    const meta = {
      name: file.name,
      type: file.type || 'Unknown',
      size: formatBytes(file.size),
      lastModified: new Date(file.lastModified).toLocaleString(),
    };

    // Add more complex metadata extraction here if needed

    setMetadata(meta);
  };

  const formatBytes = (bytes, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024,
      dm = decimals < 0 ? 0 : decimals,
      sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'],
      i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white dark:bg-gray-800 rounded shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
        Metadata Analyzer
      </h2>

      <input
        type="file"
        onChange={handleFileChange}
        className="mb-4 w-full text-gray-700 dark:text-gray-300"
      />

      {error && (
        <p className="text-red-600 mb-4">
          {error}
        </p>
      )}

      {metadata && (
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded">
          <h3 className="text-lg font-medium mb-2 text-gray-800 dark:text-gray-200">
            File Metadata:
          </h3>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
            <li><strong>Name:</strong> {metadata.name}</li>
            <li><strong>Type:</strong> {metadata.type}</li>
            <li><strong>Size:</strong> {metadata.size}</li>
            <li><strong>Last Modified:</strong> {metadata.lastModified}</li>
          </ul>
        </div>
      )}

      {!file && (
        <p className="text-gray-600 dark:text-gray-400">
          Select a file to see its metadata.
        </p>
      )}
    </div>
  );
}

export default MetaDataAnalyzer;
