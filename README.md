# <img src="./icon.png" alt="no brainer remover icon" width="32" align="absmiddle" /> no brainer remover

**Instant, zero-persistence background remover that runs 100% locally in your browser.**  
No server uploads, installable as an offline Progressive Web App (PWA), and automatically wipes images from memory when finished.

---

## Features

- **100% Client-Side Inference:** Powered by WebGPU and WebAssembly (`@imgly/background-removal` + ONNX Runtime Web). Your photos never leave your device.
- **Always-On Zero Persistence:**
  - Raw file buffers are zero-filled (`Uint8Array.fill(0)`) immediately upon decoding.
  - The original source image is purged from RAM as soon as the cutout finishes.
  - Exported cutouts are automatically scrubbed from memory right after **Download & Clear**, **Copy & Clear**, or closing/switching tabs.
- **Turbo Full-Resolution Pipeline:** Runs AI segmentation on a fast `1024px` proxy and composites the smooth alpha mask back onto your full-resolution original image.
- **Installable Offline PWA:** Includes a Web App Manifest and Service Worker that caches the app shell and AI model weights locally for instant offline launches via **Add to Home Screen**.
- **Interactive Preview Stage:** Switch between **Transparent**, **White**, **Black**, or any **Custom Color** background, and toggle between a **Dark** or **Light** transparency grid to inspect edges.

---

## Security & Privacy Architecture

Because this app runs as a static site on GitHub Pages without backend servers, security is enforced directly at the browser layer:

| Control | Implementation |
| :--- | :--- |
| **Network Egress Lockdown** | Strict `<meta http-equiv="Content-Security-Policy">` restricts `connect-src` exclusively to `'self'`, `cdn.jsdelivr.net`, and `staticimgly.com`, blocking any unauthorized outbound requests. |
| **Zero Disk / Storage Footprint** | Never writes user images to `localStorage`, `sessionStorage`, or `IndexedDB`. |
| **Magic-Byte Validation** | Inspects the first 12 binary header bytes to verify genuine `PNG`, `JPEG`, or `WEBP` signatures before decoding. |
| **Resource Caps** | Enforces a `25 MB` file size limit and `4096 × 4096 px` dimension cap to prevent browser memory exhaustion. |

---

## Repository Structure

```text
├── index.html             # Complete single-file web app, UI, CSP policy, and memory-scrubbing logic
├── manifest.webmanifest   # PWA metadata for standalone full-screen installation
├── sw.js                  # Service Worker for offline app-shell and AI model weight caching
├── icon.png               # App icon, favicon, and Apple Touch icon
└── README.md              # Project documentation
