import { useState } from 'react';
import { motion } from 'framer-motion';
import { MdKey, MdCheckCircle } from 'react-icons/md';
import { toast } from 'react-toastify';
import { useSubjects } from '../../hooks/useSubjects';
import { generateSummary, generateQuestions, generateFlashcards } from '../../services/aiService';
import './AITools.css';

const tools = [
  { id: 'summary', icon: '📝', title: 'Topic Summary', desc: 'Get a comprehensive study summary for any topic' },
  { id: 'questions', icon: '❓', title: 'Practice Questions', desc: 'Generate practice questions with answers' },
  { id: 'flashcards', icon: '🃏', title: 'Flashcards', desc: 'Create flashcards for quick revision' },
];

function AITools() {
  const { subjects, topics } = useSubjects();
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('gemini_api_key') || '');
  const [selectedTool, setSelectedTool] = useState('summary');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const subjectTopics = selectedSubject ? topics.filter(t => t.subjectId === selectedSubject) : [];

  const saveApiKey = () => {
    localStorage.setItem('gemini_api_key', apiKey);
    toast.success('API key saved!');
  };

  const handleGenerate = async () => {
    const topicObj = topics.find(t => t.id === selectedTopic);
    const subjectObj = subjects.find(s => s.id === selectedSubject);

    const topicName = customPrompt || topicObj?.name;
    const subjectName = subjectObj?.name || 'General';

    if (!topicName) {
      toast.error('Please select a topic or enter a custom prompt');
      return;
    }

    setLoading(true);
    setResponse('');

    try {
      let result;
      switch (selectedTool) {
        case 'summary':
          result = await generateSummary(topicName, subjectName);
          break;
        case 'questions':
          result = await generateQuestions(topicName, subjectName);
          break;
        case 'flashcards':
          result = await generateFlashcards(topicName, subjectName);
          break;
        default:
          result = await generateSummary(topicName, subjectName);
      }
      setResponse(result);
    } catch (err) {
      toast.error(err.message);
      setResponse('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>🤖 AI Study Assistant</h1>
      </div>
      <p className="ai-tools-header-info">
        Use AI to generate study summaries, practice questions, and flashcards. Enter your Google Gemini API key to get started.
      </p>

      {/* API Key */}
      <div className="ai-api-key glass-card">
        <MdKey style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }} />
        <input
          className="input"
          type="password"
          placeholder="Enter Gemini API Key"
          value={apiKey}
          onChange={e => setApiKey(e.target.value)}
        />
        <button className="btn btn-primary btn-sm" onClick={saveApiKey}>Save Key</button>
        {localStorage.getItem('gemini_api_key') && (
          <span className="status" style={{ color: 'var(--success)' }}>
            <MdCheckCircle /> Key saved
          </span>
        )}
      </div>

      {/* Tool Cards */}
      <div className="ai-tools-grid">
        {tools.map(tool => (
          <motion.div
            key={tool.id}
            className={`ai-tool-card glass-card ${selectedTool === tool.id ? 'selected' : ''}`}
            onClick={() => setSelectedTool(tool.id)}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="tool-icon">{tool.icon}</div>
            <h3>{tool.title}</h3>
            <p>{tool.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Input */}
      <div className="ai-input-section glass-card">
        <h3>Configure</h3>
        <div className="ai-input-row">
          <div className="form-group">
            <label className="form-label">Subject</label>
            <select className="select" value={selectedSubject} onChange={e => { setSelectedSubject(e.target.value); setSelectedTopic(''); }}>
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Topic</label>
            <select className="select" value={selectedTopic} onChange={e => setSelectedTopic(e.target.value)}>
              <option value="">Select Topic</option>
              {subjectTopics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Or enter custom prompt</label>
          <input className="input" placeholder="e.g. Binary Search Trees" value={customPrompt} onChange={e => setCustomPrompt(e.target.value)} />
        </div>
        <button
          className="btn btn-primary ai-generate-btn"
          onClick={handleGenerate}
          disabled={loading}
          style={{ marginTop: 16 }}
        >
          {loading ? (
            <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Generating...</>
          ) : (
            `✨ Generate ${tools.find(t => t.id === selectedTool)?.title}`
          )}
        </button>
      </div>

      {/* Response */}
      {(response || loading) && (
        <div className="ai-response-section glass-card">
          <h3>✨ AI Response</h3>
          {loading ? (
            <div className="loading-container">
              <div className="spinner" />
              <span style={{ color: 'var(--text-muted)' }}>Generating...</span>
            </div>
          ) : (
            <div className="ai-response-content">{response}</div>
          )}
        </div>
      )}
    </div>
  );
}

export default AITools;
