import { useEffect, useRef } from 'react';

export default function HandTrackingButton({ onHandTrackingToggle, isHandTrackingActive }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isHandTrackingActive) return;

    // Simple message for now
    const container = document.createElement('div');
    container.id = 'hand-tracking-message';
    container.style.position = 'fixed';
    container.style.top = '50%';
    container.style.left = '50%';
    container.style.transform = 'translate(-50%, -50%)';
    container.style.backgroundColor = '#6C63FF';
    container.style.color = 'white';
    container.style.padding = '40px';
    container.style.borderRadius = '10px';
    container.style.fontSize = '18px';
    container.style.textAlign = 'center';
    container.style.zIndex = '10000';
    container.innerHTML = '<p>👋 Hand Tracking Coming Soon!<br/><br/>For now, try dragging words to blanks!<br/><br/>You should see a purple line connecting the word to the nearest blank.</p>';
    document.body.appendChild(container);
    containerRef.current = container;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕ Close';
    closeBtn.style.position = 'fixed';
    closeBtn.style.top = '20px';
    closeBtn.style.right = '20px';
    closeBtn.style.zIndex = '10001';
    closeBtn.style.padding = '12px 24px';
    closeBtn.style.backgroundColor = '#FF6B6B';
    closeBtn.style.color = 'white';
    closeBtn.style.border = 'none';
    closeBtn.style.borderRadius = '8px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.fontSize = '16px';
    closeBtn.style.fontWeight = 'bold';
    closeBtn.textContent = '✕ Close';

    const handleClose = () => {
      onHandTrackingToggle(false);
    };

    closeBtn.addEventListener('click', handleClose);
    document.body.appendChild(closeBtn);

    return () => {
      if (containerRef.current && containerRef.current.parentNode) {
        containerRef.current.parentNode.removeChild(containerRef.current);
      }
      const btn = document.getElementById('hand-tracking-message');
      if (btn && btn.parentNode) {
        btn.parentNode.removeChild(btn);
      }
      closeBtn.removeEventListener('click', handleClose);
      if (closeBtn.parentNode) {
        closeBtn.parentNode.removeChild(closeBtn);
      }
    };
  }, [isHandTrackingActive, onHandTrackingToggle]);

  return (
    <button
      onClick={() => onHandTrackingToggle(!isHandTrackingActive)}
      className="btn btn-hand"
      style={{
        backgroundColor: isHandTrackingActive ? '#FF6B6B' : '#6C63FF',
        transition: 'all 0.3s ease',
      }}
    >
      🤚 {isHandTrackingActive ? 'Stop' : 'Use Hand'}
    </button>
  );
}
