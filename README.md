# Ramp CTF Challenge - Typewriter Effect

This is a React application that solves the Ramp CTF challenge by:

1. Loading a flag from a hidden URL
2. Displaying it with a typewriter effect (half second delay between characters)
3. Rendering each character as a list item

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Features

- **Loading State**: Shows "Loading..." while fetching the flag
- **Typewriter Effect**: Displays characters one by one with 500ms delay
- **List Rendering**: Each character is displayed as a separate list item
- **No External Libraries**: Uses only React APIs and browser fetch
- **Bonus**: Includes the Python script used to extract the hidden URL

## How the Challenge Was Solved

1. **URL Extraction**: Used a Python script with regex to find all `<b class="ramp ref" value="CHARACTER">` tags
2. **Flag Retrieval**: Made an HTTP request to the extracted URL to get the flag "careful"
3. **Typewriter Animation**: Implemented using React useEffect and setTimeout for character-by-character display

## Files

- `src/App.js` - Main component with typewriter logic
- `src/index.js` - React entry point
- `public/index.html` - HTML template
- `package.json` - Dependencies and scripts
- `parse_url.py` - Python script used to extract the hidden URL
- `challenge.html` - Original challenge HTML (saved for parsing)
