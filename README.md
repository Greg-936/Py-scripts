# Discount Eligibility Checker - React Portfolio Project

A modern, responsive React portfolio project showcasing a discount eligibility checker application built with React 18, Vite, and modern CSS.

## 🎯 Quick Start

**Open your portfolio:** Open [portfolio-landing.html](portfolio-landing.html) in your browser to see the full portfolio dashboard with all projects and information.

## 🚀 Features

- **Component-Based Architecture**: Clean separation of concerns with reusable React components
- **State Management**: Modern React hooks (useState) for form and result handling
- **Input Validation**: Comprehensive age validation (must be a non-negative integer)
- **Responsive Design**: Mobile-first approach with Flexbox and CSS Grid
- **Modern UI**: Gradient backgrounds, smooth animations, and hover effects
- **Portfolio Layout**: Professional header, navigation, and footer sections
- **Accessibility**: Semantic HTML and proper form labels
- **Performance**: Built with Vite for optimized development and production builds
- **Portfolio Dashboard**: Full-featured landing page showcasing all projects

## 📁 Project Structure

```
├── portfolio-landing.html       # 🎯 Main portfolio dashboard (START HERE)
├── portfolio-landing.css        # Landing page styles
├── portfolio-landing.js         # Landing page interactions
├── public/
│   └── index.html              # Main React app HTML
├── src/
│   ├── components/
│   │   ├── DiscountChecker.jsx # Main discount checker component
│   │   ├── DiscountForm.jsx    # Form component
│   │   ├── ResultMessage.jsx   # Result display component
│   │   └── Portfolio.jsx       # Portfolio wrapper component
│   ├── pages/
│   │   └── DiscountCheckerPage.jsx  # Page component
│   ├── styles/
│   │   ├── DiscountChecker.css # Discount checker styles
│   │   ├── DiscountForm.css    # Form styles
│   │   ├── ResultMessage.css   # Result message styles
│   │   ├── Portfolio.css       # Portfolio styles
│   │   └── DiscountCheckerPage.css # Page styles
│   ├── App.jsx                 # Root component
│   ├── App.css                 # App styles
│   ├── index.css               # Global styles
│   └── main.jsx                # Entry point
├── dist/                       # Built React app (production)
├── package.json
├── vite.config.js
├── discount.py                 # Original Python script
├── index.html                  # Vanilla JS version
├── style.css                   # Vanilla JS styles
├── script.js                   # Vanilla JS logic
└── README.md
```

## 🛠️ Tech Stack

- **React 18**: Modern UI library
- **Vite**: Lightning-fast build tool
- **CSS3**: Flexbox, Grid, animations, and gradients
- **JavaScript ES6+**: Modern JavaScript features

## 📦 Installation

1. Navigate to the project directory:
```bash
cd py-scrpts
```

2. Install dependencies:
```bash
npm install
```

## 🏃 How to Run

### View the Portfolio Dashboard

Simply open [portfolio-landing.html](portfolio-landing.html) in any browser - it's your complete portfolio showcase!

## 🏃 Running the React Project

### Development Mode
Start the development server with hot module replacement:
```bash
npm run dev
```
The app will open automatically at `http://localhost:3000`

### Production Build
Create an optimized production build:
```bash
npm run build
```

### Preview Production Build
Preview the production build locally:
```bash
npm run preview
```

## 🎯 Featured Project: Discount Eligibility Checker (React)

### Overview
This is the main showcase project demonstrating professional React development:

- **Architecture**: Component-based with separated concerns
- **State Management**: React hooks (useState) for local state
- **Validation**: Comprehensive input validation with error handling
- **UI/UX**: Smooth animations, transitions, and responsive design
- **Portfolio Integration**: Professional layout with header, nav, and footer

### Components
- **DiscountChecker**: Main logic component with state management
- **DiscountForm**: Reusable form component with validation
- **ResultMessage**: Display component with color-coded feedback
- **Portfolio**: Wrapper component for professional layout

### Key Highlights
✅ Modern React 18 with hooks  
✅ Vite for fast development & builds  
✅ Component-driven architecture  
✅ Professional styling with CSS3  
✅ Mobile-first responsive design  
✅ Smooth animations & interactions  
✅ Form validation & error handling  

## 🎯 How It Works

1. **User Input**: Enter age (must be a non-negative integer)
2. **Optional Membership**: Check the membership checkbox
3. **Validation**: The app validates that age is a valid number
4. **Eligibility Check**: 
   - If age ≥ 65 OR membership is checked → Eligible ✓
   - Otherwise → Not Eligible ✗
5. **Color-Coded Results**:
   - Green for eligible results
   - Red for ineligible results

## 🎨 Design Highlights

- **Gradient Theme**: Purple gradient (primary to dark) for modern look
- **Animations**: Smooth fade-in and slide effects
- **Responsive**: Works seamlessly on desktop, tablet, and mobile
- **Loading State**: Button shows "Checking..." during validation
- **Error Handling**: Clear, user-friendly error messages

## 📱 Responsive Breakpoints

- **Desktop**: Full layout (> 768px)
- **Tablet**: Adjusted spacing (481px - 768px)
- **Mobile**: Optimized for small screens (≤ 480px)

## 🔧 Component API

### DiscountChecker
Main component handling business logic and state management.

### DiscountForm
Form component with inputs for age and membership.
- Props: `onCheckEligibility` (function)

### ResultMessage
Displays eligibility result with color coding.
- Props: `isEligible` (boolean), `message` (string)

### Portfolio
Wrapper component providing portfolio layout and navigation.
- Props: `children` (React nodes)

## 🌟 Portfolio Sections

1. **Header**: Brand name and tagline
2. **Navigation**: Sticky nav with smooth scrolling links
3. **Featured Project**: Main discount checker application
4. **About Section**: Project description and tech stack
5. **Contact Section**: Call-to-action with social links
6. **Footer**: Copyright information

## 📝 License

This project is part of a personal portfolio and is available for demonstration purposes.

## 🤝 Contributing

This is a portfolio project. Feel free to fork and modify for your own use!

---

**Built with ❤️ using React & Vite**
