# NutriGo AI

NutriGo AI is a next-generation nutrition and health operating system. Built with React, TypeScript, and Firebase, it combines a premium, highly responsive glassmorphism UI with Google's Gemini AI to deliver personalized meal planning and health tracking.

## 🌟 Key Features

### 🤖 Gemini AI Integration
- **Real AI Chatbot**: A fully context-aware conversational assistant trained on your menu. Maintains conversation history and gracefully handles errors.
- **AI Food Comparison**: Select any two meals from the menu and the AI will analyze which one better fits your specific fitness goals (Weight Loss, Muscle Gain, etc.), highlighting the macro "winner" side-by-side.

### 📅 Weekly AI Meal Planner
- Generates a fully customized 7-day nutritional calendar (35 meals) based on your age, weight, gender, activity level, and goals.
- Drag, drop, and regenerate specific meals or entire days on the fly.

### 🛒 Smart Grocery List
- Automatically aggregates your 35 planned meals into a categorized shopping list (Protein, Dairy, Vegetables, etc.).
- Includes estimated total costs and interactive checklists for real-world shopping.

### 📊 Advanced Health Dashboard
- **Live Recharts**: Beautifully animated area charts tracking Calories, Protein, Weight, and Steps.
- **Nutrition History**: Analyze your macro intake over time (Today, 7 Days, 30 Days) via stacked bar charts.
- **Water Tracker**: An interactive, animated circular progress ring to track daily hydration goals with quick-add buttons.

### 💎 Premium Aesthetic
- Designed with a strict "glassmorphism" aesthetic.
- Features deep blacks, emerald/cyan accents, subtle blurs, and smooth Framer Motion animations across all user interactions.

## 🛠 Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **Backend & Database**: Firebase (Authentication & Firestore)
- **AI Engine**: Google Gemini API (`@google/genai`)
- **Build Tool**: Vite

## 🚀 Getting Started

1. **Clone the repository** (if you haven't already).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Environment Variables**:
   Create a `.env.local` file in the root directory and add your Firebase configuration and Gemini API Key:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_GEMINI_API_KEY=your_gemini_api_key
   ```
4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
5. **Build for Production**:
   ```bash
   npm run build
   ```

## 🏗 Project Structure
- `src/components`: Reusable UI elements, layout wrappers, and the AI Widget.
- `src/pages`: Main application routes (Dashboard, Planner, Compare, Profile, etc.).
- `src/services`: API handlers for Firebase syncing, Gemini AI logic, and Dashboard data aggregation.
- `src/store`: Zustand state management for Authentication and Cart functionality.
- `src/data`: Shared data models and the core NutriGo Menu.
