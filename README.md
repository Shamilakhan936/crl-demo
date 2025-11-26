# CrisisReady Coach - Demo Prototype

A role-based "AI mentor" concept for emergency management and disaster recovery professionals. This is a **demo-only prototype** with hard-coded content—no AI, no backend, no data storage.

## Features

- **Landing Page** - Professional introduction to CrisisReady Coach
- **Role Selection** - Choose from 10 different emergency management roles
- **Interactive Chat Interface** - Simulated conversation with role-specific guidance
- **Demo Q&A** - Two fully functional demo roles with 4 specific questions
- **Deliverable Generation** - Simulated document downloads
- **Professional UI/UX** - Clean, user-friendly design with brand color #1a3952

## Demo Roles

Only these two roles have functional Q&A demonstrations:

1. **Local Recovery Manager**
   - "I just stepped into this role—what should I focus on first?"
   - "Can you generate a quick startup checklist for standing up the Recovery Office?"

2. **Disaster Housing Recovery Lead**
   - "What should my first priorities be as the housing recovery lead?"
   - "Can you give me an agenda for the first Housing Recovery Work Group meeting?"

All other 8 roles display welcome messages but don't respond to questions (by design).

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Modern utility-first CSS framework
- **Pure Frontend** - No backend, APIs, or databases

## Installation & Local Development

### Prerequisites

- Node.js 16 or higher
- npm or yarn

### Setup

1. Clone or extract this repository:
```bash
cd crisisready-coach
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to the URL shown in the terminal (typically `http://localhost:5173`)

## Building for Production

Create an optimized production build:

```bash
npm run build
```

The build output will be in the `dist` folder.

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

Or push to GitHub and connect your repository at [vercel.com](https://vercel.com)

### Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Deploy:
```bash
netlify deploy --prod
```

Or drag and drop the `dist` folder at [netlify.com](https://app.netlify.com)

### GitHub Pages

1. Update `vite.config.js` and set `base` to your repository name:
```js
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/'
})
```

2. Build and deploy:
```bash
npm run build
npx gh-pages -d dist
```

## Project Structure

```
crisisready-coach/
├── public/
│   ├── recovery-office-checklist.pdf    # Demo document
│   ├── housing-recovery-agenda.pdf      # Demo document
│   └── favicon.svg                      # Site icon
├── src/
│   ├── components/
│   │   ├── LandingPage.jsx              # Landing screen
│   │   ├── LandingPage.css
│   │   ├── RoleSelection.jsx            # Role selection screen
│   │   ├── RoleSelection.css
│   │   ├── ChatScreen.jsx               # Chat interface
│   │   └── ChatScreen.css
│   ├── data/
│   │   └── content.js                   # All hard-coded content
│   ├── App.jsx                          # Main app component
│   ├── App.css
│   ├── main.jsx                         # Entry point
│   └── index.css                        # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Customization

### Brand Colors

The primary brand color `#1a3952` is configured in Tailwind. To change it, update `tailwind.config.js`:

```js
colors: {
  primary: {
    DEFAULT: '#1a3952',  // Change this
    dark: '#0f2332',     // And this
    light: '#2a5573',    // And this
  },
}
```

### Content

All text content is in `src/data/content.js`:
- Role names and IDs
- Welcome messages for all 10 roles
- Demo questions and answers
- Document download labels

### Adding More Demo Questions

Edit `src/data/content.js` and add questions to the `demoQuestions` object. Questions must match exactly (case-insensitive).

## Limitations (By Design)

This is a **concept demonstration only**:

- ❌ No AI or natural language processing
- ❌ No backend or database
- ❌ No user authentication
- ❌ No chat history persistence
- ❌ No fuzzy question matching
- ✅ Only exact question matches trigger responses
- ✅ Pure front-end simulation

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Demo prototype - All rights reserved.

## Support

This is a demonstration prototype built for video recording and concept validation. For questions about the full product vision, contact the project stakeholders.
