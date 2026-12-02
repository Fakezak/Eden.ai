<div align="center">

<!-- CUSTOM EDEN AI IMAGE -->
<img src="https://www.image2url.com/r2/default/images/1796238186076-5e83af67-2158-45d8-b143-65ae222f50f1.png" alt="Eden ai" width="400" />

<br />
<br />

# 🌿 Eden ai

### A clear space for your next thought.

<!-- GREEN BETA BADGE -->
<img src="https://img.shields.io/badge/STATUS-BETA-00FF00?style=for-the-badge&logo=statuspage&logoColor=black" alt="Beta Status" />

<br />
<br />

**The quiet, minimal desktop AI app for Windows.**  
Download the native installer for your architecture below.

<br />

[![Download 64x](https://img.shields.io/badge/Download-64x%20(Recommended)-2D2A26?style=for-the-badge&logo=windows&logoColor=white)](#-download)
[![Download 32x](https://img.shields.io/badge/Download-32x%20(Legacy)-5A5550?style=for-the-badge&logo=windows&logoColor=white)](#-download)
[![Download 86x](https://img.shields.io/badge/Download-86x%20(ARM)-C05A3E?style=for-the-badge&logo=windows&logoColor=white)](#-download)

</div>

---

## 📖 About Eden ai

**Eden ai** is a minimalist desktop application designed to give you a "clear space for your next thought." Built for speed, privacy, and focus, it runs locally on your machine and keeps your data where it belongs—with you.

> *"A quieter way to think."*

### Why Eden ai?
- 🛡️ **Private by Design** — No API keys, no cloud syncing, no tracking.
- ⚡ **Lightning Fast** — Native desktop app, zero browser overhead.
- 🎨 **Beautifully Minimal** — A warm, distraction-free interface.
- 📴 **Offline Capable** — Works without an internet connection.

---

## ⬇️ Download

> **⚠️ BETA STATUS:** Eden ai is currently in **beta**. You may encounter bugs. Please report issues on the GitHub Issues page.

| Platform | Architecture | File | Download |
|----------|--------------|------|----------|
| 🪟 Windows | **64-bit** (Recommended) | `eden-64x.exe` | [**Download**](https://your-site.com/download/64x) |
| 🪟 Windows | **32-bit** (Older PCs) | `eden-32x.exe` | [**Download**](https://your-site.com/download/32x) |
| ⚡ Windows | **ARM 86x** (Snapdragon) | `eden-86x.exe` | [**Download**](https://your-site.com/download/86x) |

> 📝 **Note:** Replace `https://your-site.com` in the table above with your actual deployed URL (e.g., your Render or Vercel link).

---

## 📂 Project Structure

Here is exactly how your repository should be organized:

```text
eden-ai/
│
├── index.js              # Express server & download routing
├── package.json          # Node.js dependencies
├── README.md             # This file
│
├── public/
│   └── index.html        # Frontend UI (HTML/CSS)
│
├── downloads/
│   ├── eden-64x.exe      # Place your 64-bit installer here
│   ├── eden-32x.exe      # Place your 32-bit installer here
│   └── eden-86x.exe      # Place your ARM installer here
│
└── assets/
    └── preview.png       # Website screenshot for README
