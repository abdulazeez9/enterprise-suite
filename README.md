# 🏢 Enterprise Suite

A modern, feature-rich enterprise application built with **Next.js 15**, **Firebase**, and **Chakra UI**. Designed as a comprehensive internal management platform with real-time communication, interactive scheduling, rich document editing, and role-based user authentication — all in a clean, responsive interface.

---

## ✨ Features

### 🔐 Authentication & User Management
- Email/password authentication via Firebase Auth
- Protected routes with session persistence
- User profile management
- Role-based access control

### 💬 Real-Time Communication
- Live messaging powered by **Firebase Firestore**
- Voice and video calling via **Agora RTC SDK**
- File sharing with **React Dropzone**
- Real-time presence indicators

### 📅 Calendar & Scheduling
- Interactive calendar with **FullCalendar** (day, week, month views)
- Create, update, and delete events
- Drag-and-drop event rescheduling
- Time grid support for precise scheduling

### 📝 Document & Content Editing
- Rich text editor powered by **React Quill**
- Quill Delta format for structured document storage
- Support for formatted text, lists, and embedded content

### 📊 Analytics & Dashboards
- Data visualizations built with **Recharts**
- Key business metrics at a glance
- Trend charts and performance summaries

### 🎨 UI & Experience
- Dark/light mode toggle via **next-themes**
- Smooth animations with **Framer Motion**
- Fully responsive layout with **Chakra UI** + **Tailwind CSS v4**
- Custom date pickers with **React Datepicker** and **Day.js**

---

## 🧰 Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 |
| Backend & DB | Firebase (Firestore, Auth, Storage) |
| UI Library | Chakra UI v2 + Tailwind CSS v4 |
| Real-Time Video | Agora RTC SDK NG |
| Calendar | FullCalendar v6 |
| Rich Text | React Quill New + Quill Delta |
| Charts | Recharts |
| Animations | Framer Motion |
| Date Handling | Day.js, React Datepicker |
| File Uploads | React Dropzone |
| Icons | Lucide React |
| Theming | next-themes |

---

## 📁 Project Structure

```
enterprise-suite/
├── app/                     # Next.js App Router
│   ├── (auth)/              # Auth routes (login, register)
│   ├── (dashboard)/         # Protected dashboard routes
│   │   ├── calendar/        # Calendar & scheduling
│   │   ├── chat/            # Real-time messaging
│   │   ├── documents/       # Rich text document editor
│   │   ├── analytics/       # Charts & reporting
│   │   └── settings/        # User & app settings
│   ├── layout.tsx           # Root layout with providers
│   └── page.tsx             # Landing / redirect page
│
├── components/              # Reusable UI components
│   ├── calendar/
│   ├── chat/
│   ├── editor/
│   └── ui/
│
├── lib/                     # Utilities & config
│   ├── firebase.ts          # Firebase initialization
│   ├── agora.ts             # Agora RTC config
│   └── utils.ts
│
├── hooks/                   # Custom React hooks
├── context/                 # React context providers
├── types/                   # TypeScript type definitions
└── public/                  # Static assets
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- A Firebase project ([create one here](https://console.firebase.google.com))
- An Agora account for video/voice ([sign up here](https://www.agora.io))

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/enterprise-suite.git
cd enterprise-suite
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Agora (Real-Time Video/Voice)
NEXT_PUBLIC_AGORA_APP_ID=your_agora_app_id
```

### 4. Set Up Firebase

In your Firebase console, enable the following:

- **Authentication** → Email/Password provider
- **Firestore Database** → Start in test mode (configure rules before production)
- **Storage** → For file uploads

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint checks |

---

## 🔒 Firebase Security Rules

Before deploying to production, update your Firestore security rules. Example:

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /messages/{messageId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

---

## 📦 Deployment

This app is optimized for deployment on **Vercel**:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Add your `.env.local` variables in the Vercel dashboard under **Project → Settings → Environment Variables**.

---

---

## 👤 Author

**Abdulazeez Muritador**  
📧 [muritador5050@gmail.com](mailto:muritador5050@gmail.com)

---

## 📄 License

This project is private and proprietary. All rights reserved.
