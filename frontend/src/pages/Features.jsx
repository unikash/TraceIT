import React from 'react';
import { Link } from 'react-router-dom'; 
import {
  FaSearch,
  FaFolderOpen,
  FaFileAlt,
  FaShieldAlt,
  FaCalendarAlt,
  FaFileSignature,
  FaUserSecret,
  FaBookOpen,
  FaChartBar,
  FaFileExport,
} from 'react-icons/fa';
import { Navigate, useNavigate } from 'react-router-dom';

const features = [
  {
    icon: FaSearch,
    title: 'Case-Based Investigation Scenarios',
    description: 'Simulate real-life digital forensic cases through guided scenarios that challenge your analytical and investigative skills.',
    path:"/CaseBasedScenarios"
  },
  {
    icon: FaFolderOpen,
    title: 'Evidence Explorer Module',
    description: 'Securely upload, organize, and analyze evidence such as images, logs, documents, and archives with intuitive file navigation.',
    path:"/EvidenceExplorer"
  },
  {
    icon: FaFileAlt,
    title: 'Metadata Analyzer',
    description: 'Extract critical details from files — like timestamps, geolocation, authorship, and device info — with powerful metadata analysis.',
    path:"/MetaDataAnalyzer"
  },
  {
    icon: FaShieldAlt,
    title: 'Hash Matching & File Integrity Checker',
    description: 'Verify evidence authenticity using MD5, SHA-1, and SHA-256 hashes to detect tampering or duplication.',      
    path:"/HashIntegrityChecker"
  },
  {
    icon: FaCalendarAlt,
    title: 'Timeline Reconstruction Tool',
    description: 'Visualize system events, user actions, and data changes to build a chronological reconstruction of incidents.',
    path:"/TimelineReconstruction"
  },
  {
    icon: FaFileSignature,
    title: 'Chain of Custody Form Generator',
    description: 'Track evidence handoffs with legally sound digital forms that maintain transparency and admissibility.',
    path:"/ChainofCustody"

  },
  {
    icon: FaUserSecret,
    title: 'Suspect Profiling & Linking Tool',
    description: 'Analyze behavior patterns and digital footprints to link suspects across multiple sources of evidence.',
    // path:"/SuspectProfilingandLinkingTool"
  },
  {
    icon: FaBookOpen,
    title: 'Knowledge Lab & Forensic Dictionary',
    description: 'Access key forensic terms and guides directly within the tool — perfect for learners and practitioners alike.',
    // path:"/KnowledgeLabandForensicDictionary"

  },
  {
    icon: FaChartBar,
    title: 'Investigation Dashboard & Case Progress',
    description: 'Track multiple cases in one place, monitor task progress, and manage user roles for efficient teamwork.',
  },
  {
    icon: FaFileExport,
    title: 'Report Generator & Summary Export',
    description: 'Export professional PDF reports with all case details, including timelines, evidence logs, and conclusions.',
  },
];

const FeaturesSection = () => {
    const navigate = useNavigate();
  return (
    <section className="bg-gray-50 py-10 px-4 md:px-20">
      <h2 className="text-3xl font-bold text-center mb-10">Core Features of TraceIT</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => {
          const FeatureContent = (
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300">
              <div className="flex items-start gap-4">
                <feature.icon className="text-2xl text-blue-600 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-1">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            </div>
          );

          return feature.path ? (
            <Link
              to={feature.path}
              key={index}
              className="block hover:scale-105 transition-transform duration-200"
            >
              {FeatureContent}
            </Link>
          ) : (
            <div key={index}>{FeatureContent}</div>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturesSection;