# VORTEX | Universal Video Hub 🌪️

![VORTEX Banner](screenshots/vortex_mockup.png)

VORTEX is a high-performance, full-stack video downloader and metadata extraction engine. Built with a premium **Vortex Kinetic** design aesthetic, it allows users to extract video content from major platforms like YouTube, TikTok, Instagram, and X (formerly Twitter) with instant local machine delivery.

## 🚀 Features

- **Multi-Platform Support**: Seamlessly extract from YouTube (including Shorts & Playlists), TikTok, Instagram Reels, and X.
- **Vortex Kinetic UI**: A futuristic, dark-themed interface built with Angular 21+, featuring glassmorphism, neon accents, and smooth micro-animations.
- **Real-Time Extraction Queue**: Track your active operations with a dynamic status manager and real-time progress feedback.
- **Smart Metadata Parsing**: Automatically fetches video titles, thumbnails, duration, and platform source before downloading.
- **Direct Streaming Engine**: High-speed Node.js backend that pipes video streams directly to the browser for instant downloads.
- **Media Library**: Integrated library view to manage and track your downloaded content history.

## 🛠️ Tech Stack

### Frontend
- **Framework**: Angular 21+ (Standalone Components)
- **State Management**: Angular Signals (for reactive, high-performance UI)
- **Styling**: Vanilla CSS with modern Glassmorphism & Neon Design System
- **HTTP**: Angular HttpClient for backend communication

### Backend
- **Runtime**: Node.js / Express
- **Engine**: `yt-dlp` (via `youtube-dl-exec`) for robust multi-platform extraction
- **Protocol**: REST API with real-time stream piping

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18+)
- [Optional] `ffmpeg` (Required for 1080p+ merging)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/vortex-hub.git
cd vortex-hub
```

### 2. Setup the Backend
```bash
cd vortex-api
npm install
node index.js
```
The API will run on `http://localhost:3000`.

### 3. Setup the Frontend
```bash
cd ../vortex-web
npm install
npm run dev
```
Open `http://localhost:4200` to start using VORTEX.

## 🛡️ License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

*Built with ❤️ by [Agha Muazam Ali]*
