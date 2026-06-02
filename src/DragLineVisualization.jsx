import { useEffect, useRef } from 'react';

export default function DragLineVisualization({ draggedWord }) {
  const svgRef = useRef(null);
  const lineRef = useRef(null);
  const draggedWordRef = useRef(null);
  const lastPosRef = useRef({ x: -1, y: -1 });

  useEffect(() => {
    draggedWordRef.current = draggedWord;
  }, [draggedWord]);

  useEffect(() => {
    const svg = svgRef.current;
    const line = lineRef.current;

    if (!svg || !line) return () => {};

    const setSize = () => {
      svg.setAttribute('width', String(window.innerWidth));
      svg.setAttribute('height', String(window.innerHeight));
      svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
    };

    const hideLine = () => {
      line.setAttribute('opacity', '0');
    };

    const updateLine = (clientX, clientY) => {
      lastPosRef.current = { x: clientX, y: clientY };
      const activeWord = draggedWordRef.current;

      if (!activeWord) {
        hideLine();
        return;
      }

      const wordButtons = document.querySelectorAll('.word-button');
      let wordButtonPos = null;

      wordButtons.forEach((btn) => {
        if (btn.textContent.trim() === activeWord) {
          const rect = btn.getBoundingClientRect();
          wordButtonPos = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          };
        }
      });

      if (!wordButtonPos || clientX < 0 || clientY < 0) {
        hideLine();
        return;
      }

      line.setAttribute('x1', String(wordButtonPos.x));
      line.setAttribute('y1', String(wordButtonPos.y));
      line.setAttribute('x2', String(clientX));
      line.setAttribute('y2', String(clientY));
      line.setAttribute('opacity', '1');
    };

    const handleDragOver = (event) => {
      updateLine(event.clientX, event.clientY);
    };

    const handleDragEnd = () => {
      hideLine();
    };

    const handleDrop = () => {
      hideLine();
    };

    const handleResize = () => {
      setSize();
      updateLine(lastPosRef.current.x, lastPosRef.current.y);
    };

    setSize();
    hideLine();

    window.addEventListener('dragover', handleDragOver);
    window.addEventListener('dragend', handleDragEnd);
    window.addEventListener('drop', handleDrop);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('dragover', handleDragOver);
      window.removeEventListener('dragend', handleDragEnd);
      window.removeEventListener('drop', handleDrop);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 5000,
      }}
    >
      <line
        ref={lineRef}
        x1="0"
        y1="0"
        x2="0"
        y2="0"
        stroke="#6c63ff"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0"
      />
    </svg>
  );
}
