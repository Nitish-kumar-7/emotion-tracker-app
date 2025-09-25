import React, { useState } from 'react';
import './App.css'; // हम CSS को बाद में लिखेंगे

function App() {
  // 1. स्टेट (State) सेट करना: खुश और दुखी की गिनती को ट्रैक करने के लिए
  const [happyCount, setHappyCount] = useState(0);
  const [sadCount, setSadCount] = useState(0);

  // 2. इवेंट हैंडलर (Event Handlers): बटनों पर क्लिक को मैनेज करने के लिए
  const handleHappyClick = () => {
    setHappyCount(happyCount + 1); // खुश गिनती को 1 से बढ़ाना
  };

  const handleSadClick = () => {
    setSadCount(sadCount + 1); // दुखी गिनती को 1 से बढ़ाना
  };

  return (
    <div className="app-container">
      {/* 3. काउंटर्स (Counters) प्रदर्शित करना */}
      <div className="count-display happy-display">
        <p>You were happy {happyCount} times</p>
      </div>

      <div className="count-display sad-display">
        <p>You were sad {sadCount} times</p>
      </div>

      {/* 4. बटन्स (Buttons) प्रदर्शित करना */}
      <div className="question-section">
        <h2>Are you happy?</h2>
        {/* 'Yes' बटन पर क्लिक करने पर happyCount बढ़ाना */}
        <button className="happy-button" onClick={handleHappyClick}>
          Yes
        </button>
      </div>

      <div className="question-section">
        <h2>Are you sad?</h2>
        {/* 'Yes' बटन पर क्लिक करने पर sadCount बढ़ाना */}
        <button className="sad-button" onClick={handleSadClick}>
          Yes
        </button>
      </div>
    </div>
  );
}

export default App;