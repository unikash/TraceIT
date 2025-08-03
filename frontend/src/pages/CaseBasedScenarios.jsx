import React, { useState } from 'react';

const cases = [
  {
    id: 1,
    title: 'Corporate Espionage Investigation',
    summary:
      'Investigate insider leaks of confidential files to competitors using timeline reconstruction and metadata analysis.',
    steps: [
      'Import disk images and collect USB logs from suspect systems.',
      'Analyze file metadata for access times and transfer activity.',
      'Reconstruct a timeline of suspicious data movement.',
      'Identify the suspect through linked accounts and devices.',
      'Generate a legal report summarizing findings.'
    ],
    fullNarrative:
      'A renowned tech firm preparing for a major product launch suspects that an insider has leaked confidential design blueprints to a competitor. The digital forensics team is tasked with analyzing file access logs, USB activity, and internal emails to identify the leaker and gather admissible evidence.',
    toolsUsed: [
      'Evidence Explorer Module',
      'Metadata Analyzer',
      'Timeline Reconstruction Tool',
      'Suspect Profiling and Linking Tool',
      'Investigation Dashboard and Case Progress Tracker',
      'Report Generator and Summary Export'
    ]
  },
  {
    id: 2,
    title: 'Ransomware Infection',
    summary:
      'Trace infection vector, analyze malware behavior, and gather evidence from an infected workstation.',
    steps: [
      'Collect system and memory images from affected workstation.',
      'Analyze malware behavior and infection timeline.',
      'Identify infection vector (email, download, vulnerability).',
      'Attempt data recovery and assess backup integrity.',
      'Document incident and report findings.'
    ],
    fullNarrative:
      'An accounting firm’s entire database becomes encrypted by ransomware, halting operations. The incident requires immediate forensic investigation to determine how the ransomware entered the system, which files were affected, and whether recovery is possible without paying the ransom.',
    toolsUsed: [
      'Case-Based Scenario Engine',
      'Hash Matching & File Integrity Checker',
      'Chain of Custody Form Generator',
      'Knowledge Lab and Forensic Dictionary'
    ]
  },
  {
    id: 3,
    title: 'Digital Harassment and Social Media Stalking',
    summary:
      'Identify anonymous online stalkers using metadata and account link analysis.',
    steps: [
      'Collect screenshots and chat exports from the victim.',
      'Analyze metadata for location and device fingerprints.',
      'Cross-check IP addresses and login activity.',
      'Build a profile linking multiple fake accounts to a single user.',
      'Generate a report for police handoff.'
    ],
    fullNarrative:
      'A university student is harassed online via fake accounts. Despite blocking multiple profiles, the stalker persists. Investigators must analyze social media metadata, IP logs, and user behavior to identify the person behind the harassment and assist in legal proceedings.',
    toolsUsed: [
      'Evidence Explorer Module (Evidence Upload)',
      'Metadata Analyzer',
      'Suspect Profiling and Linking Tool',
      'Timeline Reconstruction Tool',
      'Investigation Dashboard and Case Progress Tracker'
    ]
  },
  {
    id: 4,
    title: 'Employee Misconduct in Workplace',
    summary:
      'Investigate unauthorized access to sensitive company documents and data leaks.',
    steps: [
      'Gather cloud logs and email archives from the suspected user.',
      'Analyze document access and download timestamps.',
      'Correlate suspicious downloads with IP and device info.',
      'Establish user responsibility and intent.',
      'Generate disciplinary case report.'
    ],
    fullNarrative:
      'A company suspects an employee of leaking project bids to a rival. The digital investigation must determine if the employee accessed and shared confidential files without permission by analyzing email logs and cloud storage access activity.',
    toolsUsed: [
      'Evidence Explorer Module',
      'Metadata Analyzer',
      'Suspect Profiling and Linking Tool',
      'Report Generator and Summary Export'
    ]
  },
  {
    id: 5,
    title: 'Cyberbullying in High School Network',
    summary:
      'Trace anonymous bullying messages and identify the sender using logs and behavioral patterns.',
    steps: [
      'Collect chat logs and message timestamps from the school platform.',
      'Analyze login IPs and access records.',
      'Identify similar message content using hash comparison.',
      'Profile the student behavior patterns and login habits.',
      'Document the findings for school administration.'
    ],
    fullNarrative:
      'High school students receive harmful messages from anonymous accounts on the school platform. With no confessions, the school turns to digital forensics to identify the sender based on platform logs, hash comparison of messages, and student activity patterns.',
    toolsUsed: [
      'Case-Based Scenario Engine',
      'Evidence Explorer Module (Log Analysis)',
      'Hash Matching & File Integrity Checker',
      'Suspect Profiling and Linking Tool',
      'Investigation Dashboard and Case Progress Tracker'
    ]
  },
  {
    id: 6,
    title: 'Fraudulent Transaction via Compromised Email',
    summary:
      'Track down a phishing attack that led to financial loss through email header analysis and timeline tracing.',
    steps: [
      'Import suspicious email and payment records.',
      'Analyze email headers for spoofing, IP origin, and domain impersonation.',
      'Reconstruct the event sequence from email to payment.',
      'Identify the compromised system and timeline.',
      'Generate a fraud report for legal and insurance review.'
    ],
    fullNarrative:
      'A logistics company loses NPR 4 million after acting on a phishing email that impersonated a vendor. The finance team didn’t spot the domain spoof. Investigators analyze the email headers, DNS, and payment records to trace the fraud and support reimbursement claims.',
    toolsUsed: [
      'Evidence Explorer Module (Email & Payment Import)',
      'Metadata Analyzer',
      'Timeline Reconstruction Tool',
      'Chain of Custody Form Generator'
    ]
  },
  {
    id: 7,
    title: 'Academic Plagiarism Case',
    summary:
      'Compare student code submissions to detect and prove plagiarism using file and commit history analysis.',
    steps: [
      'Import code submissions and repository logs.',
      'Compare code files using hash matching.',
      'Analyze commit history and timestamps.',
      'Identify exact overlap between students.',
      'Document evidence for academic integrity review.'
    ],
    fullNarrative:
      'A university IT department becomes suspicious when a student submits code that closely resembles others’ work. By comparing GitHub commit histories and matching file hashes, the investigators build a strong plagiarism case for review by the academic board.',
    toolsUsed: [
      'Evidence Explorer Module (Code Import)',
      'Hash Matching & File Integrity Checker',
      'Timeline Reconstruction Tool',
      'Report Generator and Summary Export'
    ]
  }
];

export default function CaseBasedScenarios() {
  const [selectedCaseId, setSelectedCaseId] = useState(null);

  const toggleCase = (id) => {
    setSelectedCaseId(selectedCaseId === id ? null : id);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Case-Based Investigation Scenarios
      </h1>

      <div className="space-y-6">
        {cases.map(({ id, title, summary, steps, fullNarrative, toolsUsed }) => (
          <div
            key={id}
            className="border rounded-lg shadow-sm p-4 hover:shadow-md transition"
          >
            <button
              className="w-full text-left focus:outline-none"
              onClick={() => toggleCase(id)}
              aria-expanded={selectedCaseId === id}
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold">{title}</h2>
                <span className="text-blue-600 font-bold text-xl">
                  {selectedCaseId === id ? '−' : '+'}
                </span>
              </div>
              <p className="mt-1 text-gray-700">{summary}</p>
            </button>

            {selectedCaseId === id && (
              <div className="mt-4 text-gray-800 space-y-3">
                <p className="italic">{fullNarrative}</p>

                <div>
                  <h3 className="font-semibold mt-2">Steps:</h3>
                  <ol className="list-decimal list-inside space-y-1">
                    {steps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="font-semibold mt-2">Tools Used:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {toolsUsed.map((tool, index) => (
                      <li key={index}>{tool}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
