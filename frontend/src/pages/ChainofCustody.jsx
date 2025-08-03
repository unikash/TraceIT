import React, { useState } from 'react';
import { AlertCircle, Calendar, Clock, User, FileText, Lock, MapPin, CheckCircle } from 'lucide-react';

export default function ChainofCustodyForm({ evidenceId = "  " }) {
  const [formData, setFormData] = useState({
    evidenceId: evidenceId,
    caseNumber: '',
    description: '',
    category: '',
    quantity: '',
    location: '',
    collectedBy: '',
    badge: '',
    department: '',
    collectionDate: '',
    collectionTime: '',
    transferTo: '',
    transferBadge: '',
    transferDepartment: '',
    transferDate: '',
    transferTime: '',
    storageLocation: '',
    conditionNotes: '',
    sealNumber: '',
    packagingType: '',
    priority: 'normal',
    reason: '',
    witnessName: '',
    witnessSignature: '',
    collectorSignature: '',
    receiverSignature: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Evidence categories
  const categories = [
    'Physical Evidence',
    'Digital Evidence', 
    'Biological Evidence',
    'Documentary Evidence',
    'Photographic Evidence',
    'Audio/Video Evidence',
    'Drug Evidence',
    'Weapon Evidence',
    'Other'
  ];

  const packagingTypes = [
    'Evidence Bag',
    'Box',
    'Envelope',
    'Vial',
    'Freezer Container',
    'Hard Drive Container',
    'Sealed Tube',
    'Other'
  ];

  // Handle input change
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear specific error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }

  // Validation function
  function validateForm() {
    const newErrors = {};
    
    if (!formData.caseNumber.trim()) newErrors.caseNumber = 'Case number is required';
    if (!formData.description.trim()) newErrors.description = 'Evidence description is required';
    if (!formData.category) newErrors.category = 'Evidence category is required';
    if (!formData.quantity.trim()) newErrors.quantity = 'Quantity is required';
    if (!formData.location.trim()) newErrors.location = 'Collection location is required';
    if (!formData.collectedBy.trim()) newErrors.collectedBy = 'Collector name is required';
    if (!formData.badge.trim()) newErrors.badge = 'Badge number is required';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.collectionDate) newErrors.collectionDate = 'Collection date is required';
    if (!formData.collectionTime) newErrors.collectionTime = 'Collection time is required';
    if (!formData.storageLocation.trim()) newErrors.storageLocation = 'Storage location is required';
    if (!formData.sealNumber.trim()) newErrors.sealNumber = 'Seal number is required';
    if (!formData.packagingType) newErrors.packagingType = 'Packaging type is required';
    if (!formData.collectorSignature.trim()) newErrors.collectorSignature = 'Collector signature is required';
    
    // Transfer validation (if transfer fields are filled)
    if (formData.transferTo || formData.transferDate || formData.transferTime) {
      if (!formData.transferTo.trim()) newErrors.transferTo = 'Transfer recipient name is required';
      if (!formData.transferBadge.trim()) newErrors.transferBadge = 'Recipient badge number is required';
      if (!formData.transferDepartment.trim()) newErrors.transferDepartment = 'Recipient department is required';
      if (!formData.transferDate) newErrors.transferDate = 'Transfer date is required';
      if (!formData.transferTime) newErrors.transferTime = 'Transfer time is required';
      if (!formData.reason.trim()) newErrors.reason = 'Reason for transfer is required';
      if (!formData.receiverSignature.trim()) newErrors.receiverSignature = 'Receiver signature is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // Form submit handler
  function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Generate submission timestamp
    const timestamp = new Date().toISOString();
    const submissionData = {
      ...formData,
      submissionTimestamp: timestamp,
      submittedBy: formData.collectedBy,
      formVersion: '2.1',
      status: 'submitted'
    };

    // In a real application, this would send to backend
    console.log('Chain of Custody Submitted:', submissionData);
    
    setSubmitted(true);
    
    // Show success message
    setTimeout(() => {
      alert('Chain of Custody form submitted successfully!\nEvidence ID: ' + formData.evidenceId);
    }, 100);
  }

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
        <div className="text-center">
          <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Chain of Custody Submitted
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Evidence ID: <span className="font-mono font-bold">{formData.evidenceId}</span>
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Submitted on {new Date().toLocaleString()}
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg"
    >
      <div className="border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Chain of Custody Form
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          Complete all required fields to maintain proper evidence handling documentation
        </p>
      </div>

      {/* Evidence Information */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <FileText className="h-5 w-5 mr-2" />
          Evidence Information
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Evidence ID *
            </label>
            <input
              type="text"
              name="evidenceId"
              value={formData.evidenceId}
              readOnly
              className="w-full px-3 py-2 border rounded-md bg-gray-100 dark:bg-gray-700 dark:text-gray-100 cursor-not-allowed font-mono"
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Case Number *
            </label>
            <input
              type="text"
              name="caseNumber"
              value={formData.caseNumber}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.caseNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="CASE-2025-001"
            />
            {errors.caseNumber && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.caseNumber}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Description of Evidence *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Detailed description of the evidence item(s)"
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
              rows={3}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.description}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.category ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.category}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Quantity *
            </label>
            <input
              type="text"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.quantity ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="1 item, 2.5 grams, etc."
            />
            {errors.quantity && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.quantity}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Priority Level
            </label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100"
            >
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Collection Location *
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.location ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="123 Main St, Room 101"
            />
            {errors.location && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.location}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Collection Details */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <User className="h-5 w-5 mr-2" />
          Collection Details
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Collected By *
            </label>
            <input
              type="text"
              name="collectedBy"
              value={formData.collectedBy}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.collectedBy ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Officer Full Name"
            />
            {errors.collectedBy && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.collectedBy}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Badge Number *
            </label>
            <input
              type="text"
              name="badge"
              value={formData.badge}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.badge ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="12345"
            />
            {errors.badge && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.badge}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Department *
            </label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.department ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Criminal Investigation Division"
            />
            {errors.department && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.department}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Witness Name
            </label>
            <input
              type="text"
              name="witnessName"
              value={formData.witnessName}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100"
              placeholder="Witness present during collection"
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Collection Date *
            </label>
            <input
              type="date"
              name="collectionDate"
              value={formData.collectionDate}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.collectionDate ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.collectionDate && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.collectionDate}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Collection Time *
            </label>
            <input
              type="time"
              name="collectionTime"
              value={formData.collectionTime}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.collectionTime ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.collectionTime && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.collectionTime}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Packaging & Storage */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <Lock className="h-5 w-5 mr-2" />
          Packaging & Storage
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Packaging Type *
            </label>
            <select
              name="packagingType"
              value={formData.packagingType}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.packagingType ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select packaging</option>
              {packagingTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.packagingType && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.packagingType}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Seal Number *
            </label>
            <input
              type="text"
              name="sealNumber"
              value={formData.sealNumber}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.sealNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="SEAL-2025-001"
            />
            {errors.sealNumber && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.sealNumber}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Storage Location *
            </label>
            <input
              type="text"
              name="storageLocation"
              value={formData.storageLocation}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.storageLocation ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Evidence Room A, Locker 15"
            />
            {errors.storageLocation && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.storageLocation}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Condition Notes
            </label>
            <textarea
              name="conditionNotes"
              value={formData.conditionNotes}
              onChange={handleChange}
              placeholder="Physical condition, damage, or special handling requirements"
              className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100"
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Transfer Details */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <MapPin className="h-5 w-5 mr-2" />
          Transfer Details (if applicable)
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Transferred To
            </label>
            <input
              type="text"
              name="transferTo"
              value={formData.transferTo}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.transferTo ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Recipient full name"
            />
            {errors.transferTo && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.transferTo}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Recipient Badge Number
            </label>
            <input
              type="text"
              name="transferBadge"
              value={formData.transferBadge}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.transferBadge ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="54321"
            />
            {errors.transferBadge && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.transferBadge}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Recipient Department
            </label>
            <input
              type="text"
              name="transferDepartment"
              value={formData.transferDepartment}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.transferDepartment ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Forensics Laboratory"
            />
            {errors.transferDepartment && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.transferDepartment}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Reason for Transfer
            </label>
            <input
              type="text"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.reason ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Lab analysis, court presentation, etc."
            />
            {errors.reason && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.reason}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Transfer Date
            </label>
            <input
              type="date"
              name="transferDate"
              value={formData.transferDate}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.transferDate ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.transferDate && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.transferDate}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Transfer Time
            </label>
            <input
              type="time"
              name="transferTime"
              value={formData.transferTime}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.transferTime ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.transferTime && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.transferTime}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Signatures */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Signatures & Authorization
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Collector Digital Signature *
            </label>
            <input
              type="text"
              name="collectorSignature"
              value={formData.collectorSignature}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.collectorSignature ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Type your full name to sign"
            />
            {errors.collectorSignature && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.collectorSignature}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Witness Digital Signature
            </label>
            <input
              type="text"
              name="witnessSignature"
              value={formData.witnessSignature}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100"
              placeholder="Witness signature (if applicable)"
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Receiver Digital Signature
            </label>
            <input
              type="text"
              name="receiverSignature"
              value={formData.receiverSignature}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-100 ${
                errors.receiverSignature ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Receiver signature (if transfer occurred)"
            />
            {errors.receiverSignature && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.receiverSignature}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition-colors duration-200 flex items-center"
        >
          <FileText className="h-5 w-5 mr-2" />
          Submit Chain of Custody
        </button>
      </div>
    </form>
  );
}

