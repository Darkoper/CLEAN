# CLEAN - Cyberbullying Language Evaluation AI Network

An AI-powered content moderation system for short-form videos that detects offensive language, analyzes tone and emotion, and provides transparent moderation decisions.

## Features

- 🎥 **Video Upload Interface** - Drag-and-drop or browse to upload video reels
- 🔊 **Audio Analysis** - Tone detection, emotion recognition, and authenticity checks
- 📝 **Text Analysis** - Speech-to-text conversion and context analysis
- 🎯 **Risk Assessment** - Three-tier system (Hot/Warm/Cool zones)
- 🔍 **Explainable AI** - Transparent decisions with detailed explanations
- ⚖️ **Appeal System** - Users can challenge moderation decisions

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
clean/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main application page
│   └── globals.css         # Global styles
├── components/
│   ├── UploadSection.tsx   # Video upload interface
│   ├── AnalysisView.tsx    # Analysis progress view
│   └── ResultView.tsx      # Results and moderation decision
├── public/                 # Static assets
└── package.json
```

## Risk Levels

- **High Risk (Hot Zone)**: Content immediately removed, reviewed by moderators within 24 hours
- **Medium Risk (Warm Zone)**: Content hidden temporarily, human review within 48 hours
- **Low Risk (Cool Zone)**: Content approved and monitored

## Technology Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts

## Build for Production

```bash
npm run build
npm start
```

## Research Paper

This UI is based on the research paper:
**CLEAN: Cyberbullying Language Evaluation AI Network**
by A.Goplani, N. Bisht, P.Mishra, A. Mali & L. Banda
JIMS Engineering Management Technical Campus, Greater Noida, India

## License

This project is for educational and research purposes.
