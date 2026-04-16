import { useRef, useEffect } from 'react';
import { processImageToBinary } from '../utils/imageProcessing';

export default function OutputArea({ sourceImage, isProcessing, setIsProcessing }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!sourceImage) return;

    const runProcessing = async () => {
      setIsProcessing(true);
      try {
        await processImageToBinary(sourceImage, canvasRef.current);
      } catch(err) {
        console.error(err);
      } finally {
        setIsProcessing(false);
      }
    };

    runProcessing();
  }, [sourceImage, setIsProcessing]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `binary-art-${Date.now()}.png`;
    a.click();
  };

  return (
    <div className="glass-panel output-container">
      <div className="canvas-wrapper">
        <canvas ref={canvasRef}></canvas>
        {isProcessing && (
          <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span className="loader"></span>
            <p style={{ color: 'var(--primary)' }}>Processing Image...</p>
          </div>
        )}
        {!sourceImage && !isProcessing && (
          <p style={{ position: 'absolute', color: 'var(--text-muted)' }}>
            Your generated binary art will appear here
          </p>
        )}
      </div>

      <button 
        className="btn" 
        onClick={handleDownload}
        disabled={!sourceImage || isProcessing}
        style={{ marginTop: '16px', alignSelf: 'flex-end' }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        Download Binary Art
      </button>
    </div>
  );
}
