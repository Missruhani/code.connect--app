import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreatePost.css';

const CreatePost = () => {
  const [content, setContent] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [link, setLink] = useState('');
  const [fileNames, setFileNames] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFileNames(files.map((file) => file.name));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim() && !codeSnippet.trim()) {
      setStatus('⚠️ Please add a description or a code snippet first.');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      setStatus('⚠️ Please Log In first so your post saves under your profile!');
      return;
    }

    let finalContent = content.trim() || 'Shared a new code snippet';
    if (link.trim()) {
      finalContent += `\n🔗 Link: ${link.trim()}`;
    }
    if (fileNames.length > 0) {
      finalContent += `\n📎 Attachments: ${fileNames.join(', ')}`;
    }

    try {
      setLoading(true);
      setStatus('');

      const response = await fetch('http://localhost:5000/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          content: finalContent,
          codeSnippet,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus(`❌ ${data.message || 'Failed to publish post'}`);
        return;
      }

      setStatus('✅ Post published successfully!');
      setTimeout(() => {
        navigate('/');
      }, 800);
    } catch (error) {
      setStatus('❌ Could not connect to server. Make sure backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page-container">
      <h2>Create a New Post</h2>

      <form className="create-post-box" onSubmit={handleSubmit}>
        <label>Post Description / Caption</label>
        <input
          type="text"
          className="link-input"
          placeholder="What are you building or sharing today?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <label>Language</label>
        <select
          className="link-input"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="css">CSS</option>
          <option value="html">HTML</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
        </select>

        <label>Code Snippet</label>
        <textarea
          className="code-input"
          placeholder="// Paste your code snippet here..."
          value={codeSnippet}
          onChange={(e) => setCodeSnippet(e.target.value)}
          rows="6"
        />

        <label>Attachments (Images, PDF, Documents, Links, Video)</label>
        <div className="attachment-box">
          <input
            type="file"
            id="file-upload"
            multiple
            onChange={handleFileChange}
          />
          <p>
            {fileNames.length > 0
              ? `✅ Selected: ${fileNames.join(', ')}`
              : 'Drag & drop files here or click to browse globally/locally'}
          </p>
          <input
            type="text"
            placeholder="Or paste a global URL link here..."
            className="link-input"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
        </div>

        {status && (
          <p style={{ marginTop: '10px', fontWeight: 'bold' }}>{status}</p>
        )}

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Publishing...' : 'Submit Post'}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;