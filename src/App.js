import React, { useState, useEffect } from 'react';

function App() {
  const [flag, setFlag] = useState('');
  const [loading, setLoading] = useState(true);
  const [displayedFlag, setDisplayedFlag] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  // Load the flag from the hidden URL
  useEffect(() => {
    const fetchFlag = async () => {
      try {
        const response = await fetch('https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/636172');
        const flagText = await response.text();
        setFlag(flagText);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching flag:', error);
        setLoading(false);
      }
    };

    fetchFlag();
  }, []);

  // Typewriter effect - runs only once after flag is loaded
  useEffect(() => {
    if (!loading && flag && currentIndex < flag.length) {
      const timer = setTimeout(() => {
        setDisplayedFlag(prev => prev + flag[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 500); // Half second delay between characters

      return () => clearTimeout(timer);
    }
  }, [loading, flag, currentIndex]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Ramp CTF Challenge - Flag</h1>
      <ul>
        {displayedFlag.split('').map((char, index) => (
          <li key={index}>{char}</li>
        ))}
      </ul>
      
      {/* Bonus: Script used to extract the URL */}
      <div style={{ marginTop: '50px', fontSize: '12px', color: '#666' }}>
        <h3>Script used to extract the URL:</h3>
        <pre>
{`import re

# Read the HTML content from the saved file
with open('challenge.html', 'r', encoding='utf-8') as f:
    html_content = f.read()

# Find all b tags with class="ref" and extract their value attributes
pattern = r'<b class="ramp ref" value="([^"]*)"'
matches = re.findall(pattern, html_content)

# Join all characters to form the URL
url = ''.join(matches)
print("Hidden URL:", url)`}
        </pre>
      </div>
    </div>
  );
}

export default App;
