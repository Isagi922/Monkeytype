# MonkeyType Typing Speed Test

A MonkeyType-inspired typing speed test application built with React.

## Features

✨ **Complete Typing Test Features:**
- 🎯 Real-time WPM (Words Per Minute) calculation
- ✅ Accuracy tracking
- ⏱️ Multiple modes:
  - **Time mode** (15, 30, 60, 120 seconds)
  - **Words mode** (10, 25, 50, 100 words)
  - Quote mode
  - Zen mode
  - Custom mode
- 🔧 Customization options:
  - Include punctuation (@)
  - Include numbers (#)
- 🌓 Dark/Light theme toggle
- 🔤 Multiple font options:
  - JetBrains Mono
  - Courier New
  - Monaco
  - Roboto Mono
  - Fira Code
  - IBM Plex Mono

## Files

- **monkeytype.html** - Ready to use! Just open in your browser
- **monkeytype.jsx** - React component version (for integration into other projects)

## How to Use

### Quick Start (HTML Version)

1. Open `monkeytype.html` in your web browser
2. Click in the text area and start typing
3. Press `ESC` to reset and start a new test

### Controls

| Action | Effect |
|--------|--------|
| Start typing | Begins the test |
| ESC | Reset test |
| ⚙️ button | Open settings |
| Mode buttons | Switch between test modes |
| @ punctuation | Toggle punctuation in text |
| # numbers | Toggle numbers in text |

### Settings

Click the ⚙️ icon in the top right to access:
- **Theme**: Switch between dark and light modes
- **Font**: Choose from 6 different monospace fonts
- **Close**: Return to the test

## How It Works

### WPM Calculation
```
WPM = (Characters Typed / 5) / Minutes Elapsed
```

### Accuracy
```
Accuracy = (Correct Characters / Total Characters) × 100
```

### Character Highlighting
- 🟨 **Yellow** - Correct characters
- 🔴 **Red** - Incorrect characters
- 🟩 **Light yellow background** - Current cursor position

## Keyboard Shortcuts

- **ESC** - Reset current test
- **TAB** - Focus on input field (if focused elsewhere)

## Color Scheme

### Dark Mode
- Background: #323437
- Text: #d1d0c5
- Accent: #e2b714
- Surface: #1e1e1e

### Light Mode
- Background: #f8f8f8
- Text: #424242
- Accent: #e2b714
- Surface: #ffffff

## Browser Compatibility

Works on all modern browsers that support:
- React 18
- ES6+ JavaScript
- CSS3 (Flexbox, Transitions)

## Tips for Better Results

1. **Warm up** - Start with easier modes (punctuation disabled, just words)
2. **Focus on accuracy** - Speed will follow naturally
3. **Consistent practice** - Daily practice improves speed
4. **Take breaks** - Prevent fatigue and maintain focus
5. **Use time mode** - It's great for tracking progress over time

## Modes Explained

### Time Mode
Test your typing speed within a fixed time period. Choose from 15, 30, 60, or 120 seconds. Perfect for quick tests.

### Words Mode
Type a specific number of words as fast and accurately as possible. Good for consistent performance measurement.

### Quote Mode
Type famous quotes. Great for natural typing practice with punctuation and variety.

### Zen Mode
Focus on relaxed, continuous typing without pressure or timers. Perfect for practice sessions.

### Custom Mode
Create your own test with custom parameters (coming soon).

## Technical Details

- **Framework**: React 18
- **Styling**: Inline CSS with CSS variables for theming
- **Rendering**: Real-time character comparison with visual feedback
- **Performance**: Optimized with React hooks for minimal re-renders

## License

Free to use and modify for personal or educational purposes.

---

Enjoy improving your typing speed! 🚀
