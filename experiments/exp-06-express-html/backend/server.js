const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Path to the frontend folder
const frontendPath = path.join(__dirname, '..', 'frontend');

// Serve static assets (style.css) from the frontend folder
app.use(express.static(frontendPath));

// Helper function to read and send HTML files via fs module
function servePage(res, fileName) {
  const filePath = path.join(frontendPath, fileName);
  fs.readFile(filePath, 'utf-8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading HTML file');
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.status(200).send(data);
  });
}

// Routes
app.get('/', (req, res) => servePage(res, 'index.html'));
app.get('/about', (req, res) => servePage(res, 'about.html'));
app.get('/contact', (req, res) => servePage(res, 'contact.html'));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});