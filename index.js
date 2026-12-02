const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (HTML, CSS, JS) from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Route to handle the main download button (Defaults to 64x)
app.get('/download', (req, res) => {
    const filePath = path.join(__dirname, 'downloads', 'eden-64x.exe');
    res.download(filePath, 'eden-ai-64x.exe', (err) => {
        if (err) {
            console.error("Error downloading file:", err);
            if (!res.headersSent) {
                res.status(404).send("File not found. Please ensure the .exe is in the downloads folder.");
            }
        }
    });
});

// Route for specific architecture downloads
app.get('/download/:arch', (req, res) => {
    const arch = req.params.arch; // e.g., '64x', '32x', '86x'
    
    // Validate the architecture to prevent directory traversal
    const allowedArchs = ['64x', '32x', '86x'];
    if (!allowedArchs.includes(arch)) {
        return res.status(400).send("Invalid architecture requested.");
    }

    const fileName = `eden-${arch}.exe`;
    const filePath = path.join(__dirname, 'downloads', fileName);

    // res.download triggers the browser to download the file
    res.download(filePath, fileName, (err) => {
        if (err) {
            console.error(`Error downloading ${fileName}:`, err);
            if (!res.headersSent) {
                res.status(404).send(`File ${fileName} not found on server.`);
            }
        }
    });
});

// Fallback to index.html for any other routes (SPA behavior)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 eden.ai server running on http://localhost:${PORT}`);
});
