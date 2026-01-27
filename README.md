# 💰 Smart Personal Finance Tracker

**Web Dev II Final Project - Batch 2029**  
A fully functional DOM-based web application for personal finance management built with Vanilla JavaScript.

---

## 📖 Project Description

Smart Personal Finance Tracker is an interactive web application that helps users manage their income, expenses, and savings goals. Built entirely with **Vanilla JavaScript, HTML5, and CSS3** (no frameworks), it provides real-time financial calculations, budget warnings, monthly expense visualizations, and persistent data storage using localStorage.

---

## 🎯 Problem Statement

**Problem:** Many people struggle to manage personal finances effectively and need a simple tool to track daily transactions, monitor budgets, set savings goals, and visualize spending patterns.

**Solution:** This browser-based finance tracker works offline, stores data locally, and provides actionable insights to help users make better financial decisions without requiring any installation or backend server.

---

## ✨ Features Implemented

1. **Transaction Management** - Add/delete income, expense, and saving transactions with categories, notes, and dates
2. **Automatic Calculations** - Real-time total income, expenses, current balance, and monthly savings
3. **Budget Tracking** - Set monthly budget, track remaining budget, get safe daily spending recommendations
4. **Savings Goals** - Set goals with visual progress bar showing percentage completion
5. **Smart Warnings** - Alerts when budget exceeds 80% or savings goals aren't met (color-coded)
6. **Monthly Graph** - Custom bar chart built with pure HTML/CSS showing expense trends by month
7. **Data Persistence** - All data saved to localStorage with automatic loading on page refresh
8. **Responsive Design** - Mobile-first design working on phones, tablets, and desktops
9. **Premium UI** - Glassmorphism effects, gradient accents, smooth animations, toast notifications

---

## 🎓 DOM Concepts Used

This project demonstrates extensive DOM manipulation:

1. **Dynamic Element Creation** - `document.createElement()` for toast notifications, template literals for complex HTML
2. **DOM Content Manipulation** - `innerHTML` for transaction lists and graphs, `textContent` for summary values
3. **DOM Selection** - `getElementById()`, `querySelector()` for accessing elements
4. **Attribute Manipulation** - Dynamic `style` properties for progress bars, `value` for form inputs, `valueAsDate` for dates
5. **Class Manipulation** - Dynamic class assignment for transaction types and warning states
6. **Event Handling** - `addEventListener()` for forms/buttons, event delegation for delete buttons, `preventDefault()` for forms
7. **Form Manipulation** - `reset()` after submission, dynamic category options based on transaction type
8. **Conditional Rendering** - Empty state messages, warnings shown only when conditions met
9. **Animations** - CSS animations triggered by DOM changes, injected keyframe styles via JavaScript
10. **Browser APIs** - localStorage for persistence, Date API for calculations, setTimeout for notifications

---

## 🛠️ Technologies Used

**Allowed Technologies (No Frameworks):**
- HTML5 - Semantic markup and structure
- CSS3 - Styling with Flexbox, Grid, animations
- Vanilla JavaScript (ES6+) - All application logic
- localStorage API - Client-side data persistence
- Google Fonts - Inter font family

---

## 🚀 How to Run

**Prerequisites:** Any modern web browser (Chrome, Firefox, Edge, Safari)

**Steps:**
1. Download/clone the project
2. Open `index.html` in your browser (double-click or right-click → Open with)
3. Set your monthly budget and savings goal, click "Save Settings"
4. Add transactions by selecting type, entering amount, choosing category, and clicking "Add Transaction"
5. View real-time updates in summary cards, graphs, and insights
6. Data persists automatically - refresh to verify

---

## 📁 Project Structure

```
web-dev-endterm-project/
├── index.html    # Main HTML structure 
├── style.css     # All styles and animations
├── script.js     # Application logic
└── README.md     # This documentation
---

## ⚠️ Known Limitations

1. Data stored per browser only (clearing browser data resets app)
2. Single user design (no multi-user support)
3. No data export to CSV/Excel
4. Graph shows expenses only (not income)
5. Categories are predefined (cannot add custom)

---



