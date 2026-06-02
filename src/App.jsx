import { useState, useEffect } from "react";
import "./App.css";
import ZimAnimation from "./ZimAnimation";
import HandTrackingButton from "./HandTrackingButton";
import DragLineVisualization from "./DragLineVisualization";

function App() {
  const correctAnswers = ["girl", "garden", "milk"];
  const initialWords = ["garden", "animals", "day", "milk", "girl"];

  const [selectedWords, setSelectedWords] = useState(["", "", ""]);
  const [message, setMessage] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [wordBank, setWordBank] = useState(initialWords);
  const [draggedWord, setDraggedWord] = useState(null);
  const [isHandTrackingActive, setIsHandTrackingActive] = useState(false);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  // Handle hand tracking pinch to pick and drop
  useEffect(() => {
    const handleHandPinchStart = (event) => {
      const { word } = event.detail;
      setDraggedWord(word);
      setWordBank(wordBank.filter((w) => w !== word));
    };

    const handleHandDrop = (event) => {
      const { word, blankIndex } = event.detail;
      
      if (blankIndex !== null && !isNaN(blankIndex)) {
        const index = parseInt(blankIndex);
        const updated = [...selectedWords];
        
        if (updated[index] === '') {
          updated[index] = word;
          setSelectedWords(updated);
          setDraggedWord(null);
        } else {
          // Blank already filled, put word back
          setWordBank([...wordBank, word].sort());
          setDraggedWord(null);
        }
      } else {
        // Dropped on something that's not a blank, put word back
        setWordBank([...wordBank, word].sort());
        setDraggedWord(null);
      }
    };

    window.addEventListener('handPinchStart', handleHandPinchStart);
    window.addEventListener('handDrop', handleHandDrop);

    return () => {
      window.removeEventListener('handPinchStart', handleHandPinchStart);
      window.removeEventListener('handDrop', handleHandDrop);
    };
  }, [selectedWords, wordBank]);

  function handleWordClick(word) {
    // Find first empty blank or replace current selection
    const blankIndex = selectedWords.findIndex((w) => w === "");
    if (blankIndex === -1) return; // All filled

    const updated = [...selectedWords];
    updated[blankIndex] = word;
    setSelectedWords(updated);

    setWordBank(wordBank.filter((item) => item !== word));
    setMessage("");
  }

  function handleDragStart(e, word) {
    setDraggedWord(word);
    e.dataTransfer.effectAllowed = "move";
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }

  function handleDropOnBlank(e, index) {
    e.preventDefault();
    if (draggedWord && !selectedWords[index]) {
      const updated = [...selectedWords];
      updated[index] = draggedWord;
      setSelectedWords(updated);
      setWordBank(wordBank.filter((item) => item !== draggedWord));
      setMessage("");
    }
    setDraggedWord(null);
    setDragOverIndex(null);
  }

  function removeWord(index) {
    const word = selectedWords[index];
    if (word) {
      const updated = [...selectedWords];
      updated[index] = "";
      setSelectedWords(updated);
      setWordBank([...wordBank, word].sort());
      setMessage("");
    }
  }

  function checkAnswers() {
    const hasEmptyBlanks = selectedWords.some((w) => w === "");
    if (hasEmptyBlanks) {
      setMessage("Please fill all the blanks!");
      setIsCorrect(false);
      return;
    }

    const allCorrect = selectedWords.every(
      (word, index) => word === correctAnswers[index]
    );

    if (allCorrect) {
      setMessage("🎉 Excellent! You got it right!");
      setIsCorrect(true);
      setScore(score + 20);
    } else {
      setMessage("❌ Oops! Try again.");
      setIsCorrect(false);
    }
  }

  function resetGame() {
    setSelectedWords(["", "", ""]);
    setMessage("");
    setWordBank(initialWords);
    setIsCorrect(false);
  }

  return (
    <div className="game-wrapper">
      <DragLineVisualization draggedWord={draggedWord} />
      <div className="game-container">
        <header className="game-header">
          <h1>📚 Context Cloze Quest</h1>
          <div className="score-badge">Score: {score}</div>
        </header>

        <div className="reading-section">
          <p>
            The little{" "}
            <span
              className={`blank ${selectedWords[0] ? "filled" : "empty"} ${
                dragOverIndex === 0 ? "drag-over" : ""
              }`}
              data-index="0"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDropOnBlank(e, 0)}
              onDragLeave={() => setDragOverIndex(null)}
              onDragEnter={() => !selectedWords[0] && setDragOverIndex(0)}
              onClick={() => removeWord(0)}
              title="Drag a word here or click to remove"
            >
              {selectedWords[0] || "______"}
            </span>{" "}
            woke up early in the morning.
          </p>

          <p>
            She watered the plants in the{" "}
            <span
              className={`blank ${selectedWords[1] ? "filled" : "empty"} ${
                dragOverIndex === 1 ? "drag-over" : ""
              }`}
              data-index="1"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDropOnBlank(e, 1)}
              onDragLeave={() => setDragOverIndex(null)}
              onDragEnter={() => !selectedWords[1] && setDragOverIndex(1)}
              onClick={() => removeWord(1)}
              title="Drag a word here or click to remove"
            >
              {selectedWords[1] || "______"}
            </span>
            .
          </p>

          <p>
            Later, she enjoyed a bowl of warm{" "}
            <span
              className={`blank ${selectedWords[2] ? "filled" : "empty"} ${
                dragOverIndex === 2 ? "drag-over" : ""
              }`}
              data-index="2"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDropOnBlank(e, 2)}
              onDragLeave={() => setDragOverIndex(null)}
              onDragEnter={() => !selectedWords[2] && setDragOverIndex(2)}
              onClick={() => removeWord(2)}
              title="Drag a word here or click to remove"
            >
              {selectedWords[2] || "______"}
            </span>
            .
          </p>
        </div>

        <div className="word-bank-section">
          <h2>Available Words</h2>
          <div className="word-bank">
            {wordBank.map((word) => (
              <button
                key={word}
                className="word-button"
                draggable
                onDragStart={(e) => handleDragStart(e, word)}
                onDragEnd={() => setDraggedWord(null)}
                onClick={() => handleWordClick(word)}
                title="Drag to a blank or click to fill first empty blank"
              >
                {word}
              </button>
            ))}
          </div>
        </div>

        <div className="button-group">
          <button className="btn btn-reset" onClick={resetGame}>
            ↻ Reset Game
          </button>
          <button className="btn btn-submit" onClick={checkAnswers}>
            ✓ Submit Answer
          </button>
          <HandTrackingButton 
            onHandTrackingToggle={setIsHandTrackingActive}
            isHandTrackingActive={isHandTrackingActive}
          />
        </div>

        {message && (
          <div className={`message ${isCorrect ? "success" : "error"}`}>
            {message}
          </div>
        )}

        <div style={{ marginTop: "40px", paddingTop: "40px", borderTop: "2px solid #ddd" }}>
          <h2>Animation Preview (ZIM Framework)</h2>
          <ZimAnimation />
        </div>
      </div>
    </div>
  );
}

export default App;