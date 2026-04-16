import { useState, useRef } from 'react';
import { generateImageFromText } from '../utils/api';

export default function InputArea({ onImageReady, isProcessing, setIsProcessing }) {
  const [activeTab, setActiveTab] = useState('image'); // 'image' or 'text'
  const [textInput, setTextInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        setErrorMsg('Please upload a valid image file.');
        return;
    }
    setErrorMsg('');
    setIsProcessing(true);
    
    const objUrl = URL.createObjectURL(file);
    onImageReady(objUrl);
    setIsProcessing(false);
  };

  const handleTextSubmit = async () => {
    if (!textInput.trim()) {
      setErrorMsg('Please enter a description.');
      return;
    }
    setErrorMsg('');
    setIsProcessing(true);
    try {
      const objUrl = await generateImageFromText(textInput);
      onImageReady(objUrl);
    } catch (err) {
      setErrorMsg('Failed to generate image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="glass-panel">
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <button 
          className={`btn ${activeTab === 'image' ? '' : 'inactive'}`} 
          style={{ opacity: activeTab === 'image' ? 1 : 0.6 }}
          onClick={() => setActiveTab('image')}
        >
          Image Upload
        </button>
        <button 
          className={`btn ${activeTab === 'text' ? '' : 'inactive'}`} 
          style={{ opacity: activeTab === 'text' ? 1 : 0.6 }}
          onClick={() => setActiveTab('text')}
        >
          Text Description
        </button>
      </div>

      {activeTab === 'image' ? (
        <div 
          className="drag-drop-zone"
          onClick={() => fileInputRef.current?.click()}
        >
          <h2>Drop your base image here</h2>
          <p>Or click to browse files</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <textarea
            className="input-field"
            rows={4}
            placeholder="Describe the image you want to convert to binary... (e.g. 'A futuristic robot city in cyberpunk style')"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
          />
          <button className="btn" onClick={handleTextSubmit} disabled={isProcessing}>
            {isProcessing ? <span className="loader"></span> : 'Generate & Process'}
          </button>
        </div>
      )}

      {errorMsg && <p className="error-msg">{errorMsg}</p>}
    </div>
  );
}
