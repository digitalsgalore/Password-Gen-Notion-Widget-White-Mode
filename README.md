# Password Generator Widget

A sleek, modern password generator widget for creating strong, secure passwords with customizable options.

## Features

### Core Functionality
- **Adjustable Length**: Generate passwords from 1 to 128 characters (default: 20)
- **Character Type Selection**: Toggle between uppercase, lowercase, numbers, and symbols
- **Copy to Clipboard**: Quick button to copy generated password with confirmation notification

### Advanced Options
- **No Similar**: Excludes easily confused characters (i, l, 1, L, o, 0, O)
- **No Repeat**: Prevents duplicate characters in the password
- **No Sequence**: Avoids consecutive character sequences (abc, 123, etc.)
- **Letter First**: Ensures the password starts with a letter

## File Structure

```
Password Gen Notion Widget/
├── index.html       # Main HTML file with widget structure
├── styles.css       # Styling and animations
├── script.js        # Password generation logic
└── README.md        # This file
```

## Design Specifications

- **Background Color**: `#FFFFFF` (White)
- **Inner Display Color**: `#6C6C6C` (Dark Gray)
- **Text Color**: `#000000` (Black)
- **Border Color**: `#000000` (Black)
- **Responsive Design**: Optimized for desktop and mobile devices

## Getting Started

1. Open `index.html` in any modern web browser
2. Adjust the password length using the slider
3. Select desired character types and options
4. Click the "Generate" button to create a password
5. Click the clipboard icon to copy the password

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Any browser supporting ES6 JavaScript and CSS Grid

## Password Generation

The widget generates cryptographically random passwords using JavaScript's `Math.random()`. Each character is randomly selected from the available character pool based on active toggles.

### Character Sets
- **Lowercase**: a-z
- **Uppercase**: A-Z
- **Numbers**: 0-9
- **Symbols**: !@#$%^&*()-_=+[]{}|;:,.<>?

## Error Handling

- Alerts users if no character types are selected
- Prevents generation when "No Repeat" is enabled with a password length exceeding available characters
- Gracefully handles impossible constraint combinations

## Customization

You can easily customize the widget by modifying:
- **Colors**: Edit the CSS variables in `styles.css`
- **Character sets**: Update `charSets` object in `script.js`
- **Password constraints**: Modify the constraint logic in `script.js`
- **UI layout**: Adjust the HTML structure in `index.html`
