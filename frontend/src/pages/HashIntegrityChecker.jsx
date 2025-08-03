import React, { useState } from 'react';

function HashIntegrityChecker() {
  const [files, setFiles] = useState([]);
  const [hashResults, setHashResults] = useState([]);

  const handleFilesChange = async (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);

    const results = [];
    for (const file of selectedFiles) {
      const hashes = await computeHashes(file);
      results.push({ name: file.name, hashes });
    }
    setHashResults(results);
  };

  async function computeHashes(file) {
    const arrayBuffer = await file.arrayBuffer();

    // Web Crypto API hash helper
    const hashBuffer = async (algorithm, buffer) => {
      const digest = await crypto.subtle.digest(algorithm, buffer);
      return bufferToHex(digest);
    };

    // MD5 is NOT available in Web Crypto, fallback to a library or skip
    // We'll skip MD5 here unless you want me to add a js-md5 lib
    // But SHA-1 and SHA-256 are supported

    const sha1 = await hashBuffer('SHA-1', arrayBuffer);
    const sha256 = await hashBuffer('SHA-256', arrayBuffer);

    return {
      sha1,
      sha256,
      // md5: 'Not supported natively',
    };
  }

  // Helper to convert ArrayBuffer to hex string
  function bufferToHex(buffer) {
    const byteArray = new Uint8Array(buffer);
    return Array.from(byteArray)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-gray-800 rounded shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
        Hash Matching & File Integrity Checker
      </h2>

      <input
        type="file"
        multiple
        onChange={handleFilesChange}
        className="mb-4 w-full text-gray-700 dark:text-gray-300"
      />

      {hashResults.length === 0 && (
        <p className="text-gray-600 dark:text-gray-400">
          Select file(s) to generate SHA-1 and SHA-256 hashes.
        </p>
      )}

      {hashResults.map(({ name, hashes }) => (
        <div
          key={name}
          className="mb-5 p-4 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600"
        >
          <h3 className="font-medium text-gray-800 dark:text-gray-200 mb-2">
            {name}
          </h3>
          <ul className="text-sm text-gray-700 dark:text-gray-300 break-all">
            <li>
              <strong>SHA-1:</strong> {hashes.sha1}
            </li>
            <li>
              <strong>SHA-256:</strong> {hashes.sha256}
            </li>
            {/* <li>
              <strong>MD5:</strong> {hashes.md5}
            </li> */}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default HashIntegrityChecker;
