import re

# Read the HTML content from the saved file
with open('challenge.html', 'r', encoding='utf-8') as f:
    html_content = f.read()

# Find all b tags with class="ref" and extract their value attributes
pattern = r'<b class="ramp ref" value="([^"]*)"'
matches = re.findall(pattern, html_content)

# Join all characters to form the URL
url = ''.join(matches)
print("Hidden URL:", url)
print("Number of characters found:", len(matches))
print("Characters:", matches)
