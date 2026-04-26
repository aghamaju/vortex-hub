const express = require('express');
const cors = require('cors');
const youtubedl = require('youtube-dl-exec');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Fetch metadata for a video URL
app.post('/api/metadata', async (req, res) => {
    const { url } = req.body;
    
    if (!url) {
        return res.status(400).json({ error: 'Video URL is required' });
    }

    try {
        console.log(`Fetching metadata for: ${url}`);
        const metadata = await youtubedl(url, {
            dumpSingleJson: true,
            noWarnings: true,
            noCallHome: true,
            noCheckCertificate: true,
            youtubeSkipDashManifest: true,
            noPlaylist: true
        });

        res.json({
            title: metadata.title,
            thumbnail: metadata.thumbnail,
            duration: metadata.duration,
            extractor: metadata.extractor_key,
            description: metadata.description
        });
    } catch (error) {
        console.error('Error fetching metadata:', error.message);
        res.status(500).json({ error: 'Failed to fetch video metadata', details: error.message });
    }
});

// Download and stream a video URL
app.get('/api/download', async (req, res) => {
    const { url } = req.query;
    
    if (!url) {
        return res.status(400).json({ error: 'Video URL is required' });
    }

    try {
        console.log(`Streaming download for: ${url}`);
        
        // Fetch metadata first to get the title for the filename
        const metadata = await youtubedl(url, {
            dumpSingleJson: true,
            noWarnings: true,
            noPlaylist: true
        });

        const safeTitle = (metadata.title || 'VORTEX_Video').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '_');
        
        // Set headers for download
        res.header('Content-Disposition', `attachment; filename="${safeTitle}.mp4"`);
        res.header('Content-Type', 'video/mp4');

        // Execute download and pipe to response
        const subprocess = youtubedl.exec(url, {
            output: '-', // Pipe to stdout
            format: 'best', // Use 'best' to ensure a pre-merged file (video+audio) for direct streaming
            noWarnings: true,
            noPlaylist: true
        });

        subprocess.stdout.pipe(res);
        
        subprocess.stderr.on('data', (data) => {
            // Optional: Log progress to console
        });

        subprocess.on('close', (code) => {
            console.log(`Stream finished with code: ${code}`);
        });

    } catch (error) {
        console.error('Error during streaming:', error.message);
        if (!res.headersSent) {
            res.status(500).json({ error: 'Failed to stream video', details: error.message });
        }
    }
});

app.listen(PORT, () => {
    console.log(`VORTEX API is running on http://localhost:${PORT}`);
});
