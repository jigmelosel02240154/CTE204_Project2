const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Start the local server
app.listen(PORT, () => {
    console.log(`Quiz app is running at http://localhost:${PORT}`);
});

// Export the app for Vercel serverless deployment
module.exports = app;