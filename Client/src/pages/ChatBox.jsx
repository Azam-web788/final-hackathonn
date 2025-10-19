import React, { useState } from 'react';
import Drawer from '../component/Drawer';
import Navbar from '../component/Navbar';
import axios from 'axios';

export default function ChatBox() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Welcome to Health Mate! Please upload your health report to analyze.' },
  ]);
  const [loading, setLoading] = useState(false);
  const [reportFile, setReportFile] = useState(null);
  const [reportType, setReportType] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Report types from schema enum
  const reportTypes = [
    'blood_test',
    'mri',
    'xray',
    'ct_scan',
    'ultrasound',
    'ecg',
    'biopsy',
    'urine_test',
    'other',
  ];

  const handleFileChange = (e) => {
    setReportFile(e.target.files[0]);
  };

  const handleAnalyze = async () => {
    // Trim to prevent spaces from being counted as valid input
    if (!title.trim() || !reportType.trim() || !reportFile) {
      alert('Please provide report title, type, and upload a file.');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('description', description.trim());
      formData.append('reportType', reportType);

      // Dummy placeholders - replace with actual file upload logic in production
      formData.append('fileUrl', 'http://example.com/fake-file-url.pdf');
      formData.append('cloudinaryId', 'fake-cloudinary-id');
      formData.append('fileName', reportFile.name);
      formData.append('fileSize', reportFile.size);
      formData.append('fileType', reportFile.type);
      formData.append('reportDate', new Date().toISOString());
      formData.append('hospital', '');
      formData.append('doctor', '');
      formData.append('priority', 'normal');
      formData.append('notes', '');
      formData.append('shareWithDoctor', false);
      formData.append('aiAnalysis', true);

      const res = await axios.post('http://localhost:3000/api/v1/gemini/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // Adjust depending on your actual backend response structure
      const aiInsights = res.data?.data?.aiInsights || {};

      setMessages((prev) => [
        ...prev,
        { from: 'user', text: `Analyzed report: ${title.trim()}` },
        {
          from: 'bot',
          text: `Summary: ${aiInsights.summary || 'N/A'}

Key Findings: ${aiInsights.keyFindings ? aiInsights.keyFindings.join(', ') : 'N/A'}

Recommendations: ${aiInsights.recommendations ? aiInsights.recommendations.join(', ') : 'N/A'}

Risk Level: ${aiInsights.riskLevel || 'N/A'}`,
        },
      ]);
    } catch (error) {
      console.error(error);
      alert('Failed to analyze report. Try again.');
    }

    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <br />
      <div className="flex">
        <div className="w-64">
          <Drawer />
        </div>
        <div className="flex-1 p-6 bg-gray-100 min-h-screen flex flex-col">
          <h1 className="text-2xl font-bold mb-4">Health Mate Chatbot</h1>

          <div
            className="flex-1 overflow-y-auto border rounded p-4 bg-white mb-4"
            style={{ maxHeight: '500px' }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`mb-3 p-2 rounded ${
                  msg.from === 'bot' ? 'bg-blue-100 self-start' : 'bg-green-100 self-end'
                }`}
                style={{ maxWidth: '70%' }}
              >
                <pre className="whitespace-pre-wrap">{msg.text}</pre>
              </div>
            ))}
          </div>

          <div className="bg-white rounded p-4 shadow-md">
            <div className="mb-2">
              <label className="block mb-1 font-semibold">Report Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border rounded w-full px-2 py-1"
                placeholder="Enter report title"
              />
            </div>

            <div className="mb-2">
              <label className="block mb-1 font-semibold">Report Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="border rounded w-full px-2 py-1"
              >
                <option value="">Select report type</option>
                {reportTypes.map((type) => (
                  <option key={type} value={type}>
                    {type.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-2">
              <label className="block mb-1 font-semibold">Description (optional)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border rounded w-full px-2 py-1"
                rows={3}
                placeholder="Additional description"
              />
            </div>

            <div className="mb-2">
              <label className="block mb-1 font-semibold">Upload Report File</label>
              <input type="file" onChange={handleFileChange} />
            </div>

            <button
              disabled={loading}
              onClick={handleAnalyze}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Analyzing...' : 'Analyze Report'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
