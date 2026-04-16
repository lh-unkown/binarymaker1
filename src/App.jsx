import { useState } from 'react';
import InputArea from './components/InputArea';
import OutputArea from './components/OutputArea';
import './index.css';

function App() {
  const [sourceImage, setSourceImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  return (
    <>
      <div className="header">
        <h1 className="gradient-text">BinaryMaker</h1>
        <p>Convert images & text into stunning binary data art</p>
      </div>

      <div className="layout-container">
        <div>
          <h3 style={{ marginBottom: '16px', color: 'var(--text-main)' }}>1. Input Source</h3>
          <InputArea 
            onImageReady={setSourceImage} 
            isProcessing={isProcessing} 
            setIsProcessing={setIsProcessing} 
          />
        </div>

        <div>
          <h3 style={{ marginBottom: '16px', color: 'var(--text-main)' }}>2. Output Binary Art</h3>
          <OutputArea 
            sourceImage={sourceImage}
            isProcessing={isProcessing}
            setIsProcessing={setIsProcessing}
          />
        </div>
      </div>
    </>
  );
}

export default App;
