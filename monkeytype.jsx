import React, { useState, useEffect, useRef } from 'react';

const MonkeyType = () => {
  const [theme, setTheme] = useState('dark');
  const [fontFamily, setFontFamily] = useState('JetBrains Mono');
  const [mode, setMode] = useState('time');
  const [modeValue, setModeValue] = useState(60);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includePunctuation, setIncludePunctuation] = useState(false);
  
  const [testText, setTestText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(modeValue);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [charsTyped, setCharsTyped] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  
  const inputRef = useRef(null);
  const testRef = useRef(null);

  const quotes = [
    "The quick brown fox jumps over the lazy dog",
    "To be or not to be, that is the question",
    "All that glitters is not gold",
    "It was the best of times, it was the worst of times",
    "Life is what happens when you're busy making other plans",
  ];

  const commonWords = [
    'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
    'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
    'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
    'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
  ];

  const generateText = () => {
    let text = '';
    const wordCount = mode === 'words' ? modeValue : 50;
    
    for (let i = 0; i < wordCount; i++) {
      let word = commonWords[Math.floor(Math.random() * commonWords.length)];
      
      if (includePunctuation && Math.random() < 0.1) {
        word += ['.', ',', '!', '?'][Math.floor(Math.random() * 4)];
      }
      
      if (includeNumbers && Math.random() < 0.05) {
        word = Math.floor(Math.random() * 100).toString();
      }
      
      text += word + ' ';
    }
    
    return text.trim();
  };

  const resetTest = () => {
    setUserInput('');
    setStartTime(null);
    setIsActive(false);
    setTimeLeft(modeValue);
    setWpm(0);
    setAccuracy(100);
    setCharsTyped(0);
    setTestText(generateText());
    inputRef.current?.focus();
  };

  useEffect(() => {
    setTestText(generateText());
  }, [includeNumbers, includePunctuation]);

  useEffect(() => {
    setTimeLeft(modeValue);
    resetTest();
  }, [mode, modeValue]);

  useEffect(() => {
    let interval;
    
    if (isActive && mode === 'time' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive && mode === 'time') {
      setIsActive(false);
    }
    
    return () => clearInterval(interval);
  }, [isActive, mode, timeLeft]);

  useEffect(() => {
    if (startTime && isActive) {
      const elapsed = (Date.now() - startTime) / 1000 / 60;
      const chars = userInput.length;
      const words = chars / 5;
      setWpm(Math.round(words / elapsed) || 0);
      
      let correctChars = 0;
      for (let i = 0; i < userInput.length; i++) {
        if (userInput[i] === testText[i]) correctChars++;
      }
      setAccuracy(userInput.length > 0 ? Math.round((correctChars / userInput.length) * 100) : 100);
    }
  }, [userInput, startTime, isActive, testText]);

  const handleInputChange = (e) => {
    const input = e.target.value;
    
    if (!isActive && input.length > 0) {
      setIsActive(true);
      setStartTime(Date.now());
    }
    
    setUserInput(input);
    setCharsTyped(input.length);
    
    if (mode === 'words' && input.split(/\s+/).length > modeValue) {
      setIsActive(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      resetTest();
    }
  };

  const fontOptions = [
    'JetBrains Mono',
    'Courier New',
    'Monaco',
    'Roboto Mono',
    'Fira Code',
    'IBM Plex Mono',
  ];

  const themeColors = {
    dark: {
      bg: '#323437',
      text: '#d1d0c5',
      accent: '#e2b714',
      surface: '#1e1e1e',
      border: '#4a4a4a',
    },
    light: {
      bg: '#f8f8f8',
      text: '#424242',
      accent: '#e2b714',
      surface: '#ffffff',
      border: '#e0e0e0',
    },
  };

  const colors = themeColors[theme];

  return (
    <div
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        fontFamily,
        minHeight: '100vh',
        padding: '2rem',
        transition: 'all 0.3s ease',
      }}
    >
      {/* Header */}
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '24px', margin: 0, letterSpacing: '2px' }}>monkeytype</h1>
          <button
            onClick={() => setShowSettings(!showSettings)}
            style={{
              background: 'none',
              border: 'none',
              color: colors.text,
              fontSize: '20px',
              cursor: 'pointer',
              opacity: 0.6,
            }}
          >
            ⚙️
          </button>
        </div>

        {/* Settings Modal */}
        {showSettings && (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
            }}
            onClick={() => setShowSettings(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: colors.surface,
                padding: '2rem',
                borderRadius: '8px',
                minWidth: '300px',
              }}
            >
              <h2 style={{ marginTop: 0 }}>Settings</h2>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Theme</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {['dark', 'light'].map(t => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      style={{
                        flex: 1,
                        padding: '0.5rem',
                        backgroundColor: theme === t ? colors.accent : colors.border,
                        color: theme === t ? '#000' : colors.text,
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        textTransform: 'capitalize',
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Font</label>
                <select
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    backgroundColor: colors.border,
                    color: colors.text,
                    border: '1px solid ' + colors.border,
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  {fontOptions.map(font => (
                    <option key={font} value={font}>{font}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => setShowSettings(false)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  backgroundColor: colors.accent,
                  color: '#000',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Mode & Options Row */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['@ punctuation', '# numbers'].map(opt => (
              <button
                key={opt}
                onClick={() => {
                  if (opt.includes('punctuation')) setIncludePunctuation(!includePunctuation);
                  if (opt.includes('numbers')) setIncludeNumbers(!includeNumbers);
                }}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: 
                    (opt.includes('punctuation') && includePunctuation) ||
                    (opt.includes('numbers') && includeNumbers)
                      ? colors.accent
                      : colors.border,
                  color: 
                    (opt.includes('punctuation') && includePunctuation) ||
                    (opt.includes('numbers') && includeNumbers)
                      ? '#000'
                      : colors.text,
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'all 0.2s',
                }}
              >
                {opt}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['time', 'words', 'quote', 'zen', 'custom'].map(m => (
              <div key={m}>
                <button
                  onClick={() => {
                    setMode(m);
                    if (m === 'time') setModeValue(60);
                    if (m === 'words') setModeValue(50);
                  }}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: mode === m ? colors.accent : colors.border,
                    color: mode === m ? '#000' : colors.text,
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    transition: 'all 0.2s',
                  }}
                >
                  {m}
                </button>
                {(m === 'time' || m === 'words') && mode === m && (
                  <input
                    type="number"
                    value={modeValue}
                    onChange={(e) => setModeValue(parseInt(e.target.value) || 1)}
                    style={{
                      display: 'block',
                      marginTop: '0.25rem',
                      padding: '0.25rem 0.5rem',
                      backgroundColor: colors.surface,
                      color: colors.text,
                      border: '1px solid ' + colors.border,
                      borderRadius: '4px',
                      width: '100%',
                      fontSize: '12px',
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', fontSize: '18px' }}>
          <div>
            <div style={{ opacity: 0.6, fontSize: '12px', marginBottom: '0.25rem' }}>wpm</div>
            <div style={{ fontSize: '28px', color: colors.accent, fontWeight: 'bold' }}>{wpm}</div>
          </div>
          <div>
            <div style={{ opacity: 0.6, fontSize: '12px', marginBottom: '0.25rem' }}>acc</div>
            <div style={{ fontSize: '28px', color: accuracy >= 95 ? colors.accent : '#ff6b6b' }}>
              {accuracy}%
            </div>
          </div>
          {mode === 'time' && (
            <div>
              <div style={{ opacity: 0.6, fontSize: '12px', marginBottom: '0.25rem' }}>time</div>
              <div style={{ fontSize: '28px', color: colors.accent, fontWeight: 'bold' }}>
                {timeLeft}s
              </div>
            </div>
          )}
        </div>

        {/* Test Text */}
        <div
          ref={testRef}
          style={{
            backgroundColor: colors.surface,
            padding: '2rem',
            borderRadius: '8px',
            marginBottom: '2rem',
            lineHeight: '1.8',
            fontSize: '18px',
            minHeight: '120px',
          }}
        >
          {testText.split('').map((char, idx) => {
            let color = colors.text;
            if (idx < userInput.length) {
              color = userInput[idx] === char ? colors.accent : '#ff6b6b';
            }
            return (
              <span
                key={idx}
                style={{
                  color,
                  backgroundColor:
                    idx === userInput.length ? 'rgba(226, 183, 20, 0.2)' : 'transparent',
                }}
              >
                {char}
              </span>
            );
          })}
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={userInput}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Start typing..."
          autoFocus
          style={{
            width: '100%',
            padding: '1rem',
            backgroundColor: colors.surface,
            color: colors.text,
            border: '2px solid ' + colors.border,
            borderRadius: '8px',
            fontSize: '16px',
            fontFamily,
            boxSizing: 'border-box',
            transition: 'border-color 0.2s',
            outline: 'none',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = colors.accent;
          }}
          onBlur={(e) => {
            e.target.style.borderColor = colors.border;
          }}
        />

        <div style={{ marginTop: '1rem', textAlign: 'center', opacity: 0.5, fontSize: '12px' }}>
          press ESC to reset
        </div>
      </div>
    </div>
  );
};

export default MonkeyType;