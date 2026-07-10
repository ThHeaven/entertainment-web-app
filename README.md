# 🎬 Entertainment Web Application

A modern, highly optimized entertainment web application powered by React and the TMDB API. The project features an enterprise-grade configuration layer[cite: 3], modular styling via SCSS Modules[cite: 4, 5], infinite scrolling pagination driven by the browser Intersection Observer API, and client-side data persistence.

---

## 🚀 Complete Local Setup & Execution Guide

Follow these exact steps in your terminal to configure, install, and run the application locally:

### 1. Environment Setup (Node.js)
This project includes an `.nvmrc` file to ensure the correct Node.js version is used. Switch to the target project version by running:
```bash
nvm use

```

*(If you do not use NVM, please ensure you are running Node.js version 20 or higher).*

### 2. Install Project Dependencies

Pull down all required runtime packages and configuration tools specified in the package manifest:

```bash
npm install

```

### 3. Environment Variables Injection

The application securely validates API keys through a centralized configuration module. You must create a local `.env` file from the provided example template:

1. Duplicate the template file:
```bash
cp .env.example .env

```


2. Open the newly created `.env` file and replace the placeholder text with your personal TMDB Read Access Token:
```text
VITE_TMDB_ACCESS_TOKEN=your_actual_tmdb_jwt_token_here

```



### 4. Run the Local Development Server

Launch the local Vite development compilation instance:

```bash
npm run dev

```

Once the compilation finishes, open your browser and navigate to the local address displayed in your terminal (typically **`http://localhost:5173`**).

---