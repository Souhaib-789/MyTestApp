# 🚀 React Native Auth App (TypeScript)

A simple and clean **authentication flow** built with **React Native + TypeScript**, using **Context API** and **AsyncStorage** for session persistence.

This project is focused on **learning real-world auth logic**, not just UI.


## ✨ Features

- 🔐 Login & Signup
- 🧠 Global Auth State using Context API
- 💾 Persistent Login with AsyncStorage
- 🚦 Auth-based Navigation (AuthStack / AppStack)
- 👁 Show / Hide Password
- ✅ Input Validation (Email & Password)
- 📱 Clean & reusable components



## 🛠 Tech Stack

- **React Native**
- **TypeScript**
- **React Navigation**
- **Context API**
- **AsyncStorage**



## 📂 Project Structure
src
├── components/
│ ├── Button.tsx
│ ├── Input.tsx
│ ├── TextComponent.tsx
│ └── Header.tsx
│
├── context/
│ └── AuthContext.tsx
│
├── navigations/
│ ├── AppStack.tsx
│ ├── AuthStack.tsx
│ └── AppNavigation.tsx
│
├── screens/
│ ├── Login.tsx
│ ├── Signup.tsx
│ └── Home.tsx
│
├── utilities/
│ ├── asyncStorage.ts
│ ├── validators.ts
│ └── colors.ts
│
└── App.tsx

## ▶️ Getting Started

### 1️⃣ Install dependencies
```bash
npm install

npx react-native run-android
# or
npx react-native run-ios


👨‍💻 Author

M.Souhaib
Software Engineer

