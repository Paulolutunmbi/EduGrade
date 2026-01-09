# EduGrade

A web-based student grading system for Nigerian educational institutions, supporting multiple grading formats across Secondary School, Polytechnic/Monotechnic, and University levels.

## Features

- **Secondary School Grading System**
  - Letter grades: A, B, C, D, E, F
  - Score range: 0-100
  - Includes motivational feedback messages and color-coded results

- **Polytechnic / Monotechnic Grading System**
  - Letter grades: A, AB, B, BC, C, CD, D, E, F
  - Score range: 0-100
  - Color-coded results (no feedback messages)

- **University Grading System**
  - Letter grades: A, B, C, D, E, F
  - Score range: 0-100
  - Color-coded results (no feedback messages)

- **Modern UI/UX**
  - Responsive design for mobile, tablet, and desktop
  - Clean and professional interface
  - Smooth animations and transitions
  - Consistent EduGrade branding across all pages

## Technology Stack

- **HTML5** - Page structure and content
- **Tailwind CSS** (CDN) - Styling and responsive design
- **Vanilla JavaScript** - Grading logic and interactivity

## Project Structure

```
├── index.html              # Main landing page
├── secondary.html          # Secondary school grading page
├── polytechnic.html        # Polytechnic/Monotechnic grading page
├── university.html         # University grading page
├── secondary.js            # Secondary school grading logic
├── polytechnic.js          # Polytechnic/Monotechnic grading logic
└── university.js           # University grading logic
```

## Usage

1. Open `index.html` in a web browser
2. Select the grading system you want to use:
   - Secondary School
   - Polytechnic / Monotechnic
   - University
3. Enter a student score (0-100)
4. Click "Check Grade" to see the result

**Note:** Motivational feedback messages are only available in the Secondary School grading system. Polytechnic/Monotechnic and University systems display grades with color indicators only.

## Live Demo

Visit the live project: [https://edu-grade-kappa.vercel.app/](https://edu-grade-kappa.vercel.app/)

## Installation

No installation required! Simply clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/Paulolutunmbi/EduGrade.git
cd EduGrade
# Open index.html in your browser
```

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## License

This project is for learning and educational purposes.

## Author

**Paulo Lutunmbi**

---

© 2026 EduGrade • Professional Student Grading System
