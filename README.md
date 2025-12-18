# DeepDefender Setup Guide

It looks like **Node.js** is not installed on your system.
The code you have is a **React Web Application**, which requires Node.js to build and run.

## 1. Install Node.js
1.  Go to the official website: [https://nodejs.org/](https://nodejs.org/)
2.  Download the **LTS (Long Term Support)** version for Windows.
3.  Run the installer. **Important:** During installation, make sure the option **"Add to PATH"** is checked (it usually is by default).
4.  After installation, **close this terminal/VS Code completely** and reopen it to refresh the system path.

## 2. Run the App
Once Node.js is installed, run these commands in the `DEEPDEFENDER` folder:

```powershell
# 1. Install dependencies (React, Tailwind, etc.)
npm install

# 2. Start the website
npm run dev
```

## 3. Usage
-   A local link will appear (e.g., `http://localhost:5173`).
-   Ctrl+Click it to open the DeepDefender app in your browser.
-   Upload a Selfie -> It should say **AUTHENTIC**.
-   Upload an AI Image -> It should say **FAKE**.
