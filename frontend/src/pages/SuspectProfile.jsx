import React, { useEffect, useState } from "react";
import { User, Eye, AlertTriangle, MapPin, Calendar, Search, Plus, Filter, FileText, Link2 } from "lucide-react";

// Mock API function for demonstration
const getAllSuspectsApi = () => {
  return Promise.resolve([
    {
      id: 1,
      name: "Marcus Chen",
      alias: "The Ghost",
      age: 34,
      location: "Downtown District",
      riskLevel: "HIGH",
      lastSeen: "2024-07-15",
      crimes: ["Robbery", "Assault"],
      status: "At Large",
      description: "Known for sophisticated heists and evading capture",
      connections: ["Sarah Martinez", "Tony Blake"],
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Elena Rodriguez",
      alias: "Red Phoenix",
      age: 29,
      location: "Harbor District",
      riskLevel: "MEDIUM",
      lastSeen: "2024-07-12",
      crimes: ["Fraud", "Identity Theft"],
      status: "Under Surveillance",
      description: "Master of disguise with multiple false identities",
      connections: ["Marcus Chen"],
      photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Viktor Petrov",
      alias: "The Mechanic",
      age: 42,
      location: "Industrial Zone",
      riskLevel: "LOW",
      lastSeen: "2024-07-10",
      crimes: ["Burglary", "Vandalism"],
      status: "Detained",
      description: "Specializes in breaking and entering commercial properties",
      connections: [],
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Amara Johnson",
      alias: "Digital Shadow",
      age: 26,
      location: "Tech Quarter",
      riskLevel: "HIGH",
      lastSeen: "2024-07-16",
      crimes: ["Cybercrime", "Hacking"],
      status: "At Large",
      description: "Elite hacker targeting financial institutions",
      connections: ["Elena Rodriguez"],
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face"
    }
  ]);
};

const SuspectCard = ({ suspect, onViewDetails }) => {
  const getRiskColor = (level) => {
    switch (level) {
      case "HIGH": return "bg-red-100 text-red-800 border-red-200";
      case "MEDIUM": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "LOW": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "At Large": return "bg-red-500";
      case "Under Surveillance": return "bg-yellow-500";
      case "Detained": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      <div className="relative">
        <img 
          src={suspect.photo} 
          alt={suspect.name}
          className="w-full h-48 object-cover"
        />
        <div className={`absolute top-3 right-3 w-4 h-4 rounded-full ${getStatusColor(suspect.status)}`}></div>
        <div className={`absolute bottom-3 left-3 px-2 py-1 rounded-full text-xs font-bold ${getRiskColor(suspect.riskLevel)}`}>
          {suspect.riskLevel} RISK
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <User className="w-5 h-5 text-gray-600" />
          <h3 className="font-bold text-lg text-gray-900">{suspect.name}</h3>
        </div>
        
        <p className="text-sm text-gray-600 mb-3">
          <span className="font-semibold">Alias:</span> {suspect.alias}
        </p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span>{suspect.location}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span>Last seen: {suspect.lastSeen}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <AlertTriangle className="w-4 h-4 text-gray-500" />
            <span>Status: {suspect.status}</span>
          </div>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Crimes:</span>
          </p>
          <div className="flex flex-wrap gap-1">
            {suspect.crimes.map((crime, index) => (
              <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                {crime}
              </span>
            ))}
          </div>
        </div>
        
        {suspect.connections.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-gray-700 mb-2">
              <span className="font-semibold">Connections:</span>
            </p>
            <div className="flex items-center gap-1">
              <Link2 className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">{suspect.connections.length} known associates</span>
            </div>
          </div>
        )}
        
        <button 
          onClick={() => onViewDetails(suspect)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Eye className="w-4 h-4" />
          View Details
        </button>
      </div>
    </div>
  );
};

export default function SuspectProfiles() {
  const [suspects, setSuspects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRisk, setFilterRisk] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [selectedSuspect, setSelectedSuspect] = useState(null);

  useEffect(() => {
    getAllSuspectsApi().then(data => setSuspects(data));
  }, []);

  const filteredSuspects = suspects.filter(suspect => {
    const matchesSearch = suspect.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         suspect.alias.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = filterRisk === "ALL" || suspect.riskLevel === filterRisk;
    const matchesStatus = filterStatus === "ALL" || suspect.status === filterStatus;
    
    return matchesSearch && matchesRisk && matchesStatus;
  });

  const handleViewDetails = (suspect) => {
    setSelectedSuspect(suspect);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            🔍 SUSPECT PROFILING & LINKING TOOL
          </h1>
          <p className="text-gray-300 text-lg">Advanced Criminal Investigation Database</p>
        </div>

        {/* Controls */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-6 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search suspects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Risk Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <select
                value={filterRisk}
                onChange={(e) => setFilterRisk(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="ALL">All Risk Levels</option>
                <option value="HIGH">High Risk</option>
                <option value="MEDIUM">Medium Risk</option>
                <option value="LOW">Low Risk</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="relative">
              <AlertTriangle className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="ALL">All Status</option>
                <option value="At Large">At Large</option>
                <option value="Under Surveillance">Under Surveillance</option>
                <option value="Detained">Detained</option>
              </select>
            </div>

            {/* Add New Button */}
            <button className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" />
              Add New Suspect
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4">
            <div className="text-2xl font-bold text-red-300">
              {suspects.filter(s => s.riskLevel === "HIGH").length}
            </div>
            <div className="text-red-200 text-sm">High Risk</div>
          </div>
          <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4">
            <div className="text-2xl font-bold text-yellow-300">
              {suspects.filter(s => s.status === "At Large").length}
            </div>
            <div className="text-yellow-200 text-sm">At Large</div>
          </div>
          <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-300">
              {suspects.filter(s => s.status === "Under Surveillance").length}
            </div>
            <div className="text-blue-200 text-sm">Under Watch</div>
          </div>
          <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-300">
              {suspects.filter(s => s.status === "Detained").length}
            </div>
            <div className="text-green-200 text-sm">Detained</div>
          </div>
        </div>

        {/* Suspect Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSuspects.map((suspect) => (
            <SuspectCard 
              key={suspect.id} 
              suspect={suspect} 
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {filteredSuspects.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-300 text-lg">No suspects found matching your criteria</p>
          </div>
        )}

        {/* Modal for suspect details */}
        {selectedSuspect && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">Suspect Details</h2>
                  <button 
                    onClick={() => setSelectedSuspect(null)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <img 
                      src={selectedSuspect.photo} 
                      alt={selectedSuspect.name}
                      className="w-full h-64 object-cover rounded-lg mb-4"
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-bold text-lg">{selectedSuspect.name}</h3>
                      <p className="text-gray-600">"{selectedSuspect.alias}"</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold">Age:</span> {selectedSuspect.age}
                      </div>
                      <div>
                        <span className="font-semibold">Location:</span> {selectedSuspect.location}
                      </div>
                      <div>
                        <span className="font-semibold">Risk Level:</span> {selectedSuspect.riskLevel}
                      </div>
                      <div>
                        <span className="font-semibold">Status:</span> {selectedSuspect.status}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-2">Description:</h4>
                      <p className="text-gray-700 text-sm">{selectedSuspect.description}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-2">Known Crimes:</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedSuspect.crimes.map((crime, index) => (
                          <span key={index} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                            {crime}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {selectedSuspect.connections.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-2">Known Associates:</h4>
                        <div className="space-y-1">
                          {selectedSuspect.connections.map((connection, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <Link2 className="w-3 h-3 text-gray-500" />
                              <span>{connection}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}