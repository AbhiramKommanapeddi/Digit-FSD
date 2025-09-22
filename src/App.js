import React, { useState } from 'react';
import './App.css';
import CodeBlock from './CodeBlock';

function App() {
  const [prompt, setPrompt] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setCode('');
    try {
      const res = await fetch('http://localhost:5000/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.code) setCode(data.code);
      else setError(data.error || 'No code generated.');
    } catch (err) {
      setError('Failed to fetch code.');
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="app-container">
      <h1>AI Code Generator</h1>
      <form onSubmit={handleSubmit} className="prompt-form">
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Enter your prompt..."
          rows={4}
        />
        <button type="submit" disabled={loading || !prompt.trim()}>
          {loading ? 'Generating...' : 'Generate Code'}
        </button>
      </form>
      {error && <div className="error">{error}</div>}
      {code && (
        <div className="code-output">
          <CodeBlock code={code} />
          <button onClick={handleCopy}>Copy to Clipboard</button>
        </div>
      )}
    </div>
  );
}

export default App;
