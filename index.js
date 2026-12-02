const express = require('express');
const path = require('path');
const app = express();

// Serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Serve files from the 'downloads' folder directly
app.use('/downloads', express.static(path.join(__dirname, 'downloads')));

// Route to handle the main download button (Defaults to 64x)
app.get('/download', (req, res) => {
    const filePath = path.join(__dirname, 'downloads', 'eden-64x.exe');
    res.download(filePath, 'eden-ai-64x.exe', (err) => {
        if (err) {
            console.error("Error downloading file:", err);
            if (!res.headersSent) {
                res.status(404).send("File not found.");
            }
        }
    });
});

// Route for specific architecture downloads
app.get('/download/:arch', (req, res) => {
    const arch = req.params.arch;
    const allowedArchs = ['64x', '32x', '86x'];
    if (!allowedArchs.includes(arch)) {
        return res.status(400).send("Invalid architecture requested.");
    }

    const fileName = `eden-${arch}.exe`;
    const filePath = path.join(__dirname, 'downloads', fileName);

    res.download(filePath, fileName, (err) => {
        if (err) {
            console.error(`Error downloading ${fileName}:`, err);
            if (!res.headersSent) {
                res.status(404).send(`File ${fileName} not found.`);
            }
        }
    });
});

// Catch-all: serve index.html for any other route
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Export for Vercel (CRITICAL for deployment)
module.exports = app;

// For local development only
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`🚀 Eden ai server running on http://localhost:${PORT}`);
    });
}
