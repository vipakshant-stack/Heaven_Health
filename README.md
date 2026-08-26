# Haven Health

A public hospital demo site: landing page, doctors directory, appointment form, contact/emergency, and a floating AI health assistant. There is **no login**, **no patient database**, and **no backend store** — appointment requests stay in `localStorage`.

## Stack

- React + Vite
- Groq Chat Completions API (proxied by the Vite dev server so the key never ships to the browser)
- Inter via Google Fonts

## Setup

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Clone or download this repository.

2. Install dependencies:
```bash
npm install
```

3. Copy the environment template:
```bash
cp .env.example .env
```

On Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

4. Get an API key:
   - Go to [Groq Console](https://console.groq.com/keys)
   - Create or copy your API key (starts with `gsk_`)

5. Edit `.env` and add your key:
```
GROQ_API_KEY=gsk_your_key_here
```

**⚠️ Important:** Never commit `.env` to git. If a key is accidentally exposed, rotate it immediately at the Groq console.

## Run

### Development
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Production Build
```bash
npm run build
npm run preview
```

## Features

- **Home page**: Hero section, hospital info, department cards with specialties
- **Doctors page**: Grid of doctor profiles with availability status
- **Book appointment**: Form to request an appointment (stored in browser localStorage)
- **Contact & emergency**: Contact info, emergency number, address, and map placeholder
- **AI Health Assistant**: Floating chat widget that suggests departments based on symptoms

## How the AI Assistant Works

The chat widget (bottom-right corner) posts messages to `/api/chat`. A Vite development server middleware:
1. Intercepts the request
2. Forwards it to `https://api.groq.com/openai/v1/chat/completions`
3. Authenticates using `GROQ_API_KEY` from `.env`
4. Returns Groq's response to the UI

The assistant includes a clear disclaimer: *"This is not a substitute for professional medical advice."*

### Deployment Note
Static hosts (GitHub Pages, Netlify static) don't include the proxy. For a public deployment, you'll need to:
- Deploy this to a platform that supports Node.js (Vercel, Railway, etc.), OR
- Add a serverless function that proxies requests to Claude, OR
- Keep this as a local-only demo

## Folder Structure

```
haven-health/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── ChatWidget.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Doctors.jsx
│   │   ├── Book.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js          (Groq API proxy middleware)
├── package.json
├── .env.example
├── .env                    (not committed to git)
├── .gitignore
└── README.md
```

## Customization

### Change Hospital Details
Edit `src/data.js`:
```javascript
export const HOSPITAL = {
  name: "Your Hospital Name",
  tagline: "Your tagline here",
  // ... other fields
};
```

### Modify Departments
Also in `src/data.js`:
```javascript
export const departments = [
  // Add or remove departments as needed
];
```

### Adjust AI Behavior
In `vite.config.js`, modify the `SYSTEM_PROMPT` to change how the assistant responds.

## API Response Format

The assistant returns plain text responses limited to ~500 characters, keeping answers calm and concise. Emergency symptoms trigger a directive to call emergency services (112 / 911).

## GitHub & Deployment

This repo is ready to push to GitHub once you add a remote:
```bash
git remote add origin https://github.com/yourusername/haven-health.git
git push -u origin main
```

`.gitignore` automatically excludes:
- `.env` (your API keys)
- `node_modules/` (dependencies)
- `dist/` (build output)

## License

MIT (or your preferred license)

## Support

For issues with:
- **Groq API**: See [Groq Docs](https://console.groq.com/docs)
- **React/Vite**: Check [Vite Docs](https://vitejs.dev/) and [React Docs](https://react.dev/)
- **This demo**: Review the code in `src/` or reach out with questions
