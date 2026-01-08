# ⏱️ PRO Stopwatch Web App | SkillCraft Technology Internship

![Project Status](https://img.shields.io/badge/Status-Completed-success?style=flat-square)
![Tech Stack](https://img.shields.io/badge/React-Vite-blue?style=flat-square&logo=react)

## 📖 Overview

This is **Task 02** of my web development internship at **SkillCraft Technology**.

It is a high-precision stopwatch application built with React. Unlike basic counters that rely on `setTimeout` (which drifts over time), this app calculates elapsed time using `Date.now()` deltas for millisecond accuracy. It features a "Cyberpunk/Dashboard" aesthetic with neon accents and a glassmorphism UI.

### ✨ Key Features

* **Millisecond Precision:** Uses delta-time calculation to prevent clock drift.
* **Lap History System:** Records split times and displays them in a reverse-chronological scrollable list (newest laps on top).
* **Persistent Layout:** The UI is contained within a fixed-height glass card, preventing layout shifts when the lap list grows.
* **Smart Controls:**
  * **Start/Pause:** Toggles state without resetting time.
  * **Lap:** Disabled when the timer is paused to prevent accidental clicks.
  * **Reset:** Instantly clears time and history.
  * **Clear History:** A dedicated button to wipe just the laps while keeping the timer running.

---

## 🛠️ Tech Stack

* **Framework:** React.js (Vite)
* **State Management:** `useState`, `useRef`, `useEffect`
* **Styling:** CSS3 (Flexbox, Backdrop-Filter, CSS Variables)
* **Fonts:** 'Share Tech Mono' (Digital Display) & 'Poppins' (UI Text)

---

## 🚀 How to Run Locally

1. **Clone the repository:**

    ```bash
    git clone https://github.com/Yuvraj-Malik/SCT_WD_2
    ```

2. **Navigate to the project folder:**

    ```bash
    cd SCT_WD_2
    ```

3. **Install dependencies:**

    ```bash
    npm install
    ```

4. **Start the app:**

    ```bash
    npm run dev
    ```

---
