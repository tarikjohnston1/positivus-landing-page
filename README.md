# Positivus - Digital Marketing Agency Landing Page

![React](https://img.shields.io/badge/React-18.2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

A modern, responsive landing page for a digital marketing agency built with **React**. Converted from a beautiful Figma design to fully functional code.

## 🎨 Design

This project is based on the [Positivus Landing Page Design](https://www.figma.com/design/qr4TVfUguNfqJVIEYW2L2L/Positivus-Landing-Page-Design--Community-) from the Figma Community.

## ✨ Features

- ⚛️ **Built with React** - Modern React 18 with functional components and hooks
- 📱 **Fully Responsive** - Works beautifully on desktop, tablet, and mobile
- 🎯 **Component-Based Architecture** - Reusable, maintainable components
- 🎨 **Pixel-Perfect Design** - Faithful recreation of the Figma design
- ♿ **Accessible** - Semantic HTML and proper ARIA labels
- 🚀 **Fast Performance** - Optimized images and code
- 💚 **Interactive Elements**:
  - Accordion-style process section with React state
  - Form validation
  - Smooth scroll navigation
  - Hover effects and animations

## 🛠️ Tech Stack

- **React** 18.2.0
- **CSS3** - Modern styling with Flexbox and Grid
- **Space Grotesk** font from Google Fonts
- **Create React App** for build tooling

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/positivus-landing-page.git
cd positivus-landing-page
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 📂 Project Structure

```
positivus-landing-page/
├── public/
│   ├── images/           # All images and illustrations
│   └── index.html        # HTML template
├── src/
│   ├── components/       # React components
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── CompanyLogos.js
│   │   ├── Services.js
│   │   ├── CTABlock.js
│   │   ├── CaseStudies.js
│   │   ├── Process.js
│   │   ├── Team.js
│   │   ├── Testimonials.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── styles/
│   │   └── App.css      # Global styles
│   ├── App.js           # Main component
│   └── index.js         # Entry point
├── package.json
└── README.md
```

## 🎯 Key Components

### Process Component
Interactive accordion with React useState:
```jsx
const [activeStep, setActiveStep] = useState(0);
```

### Contact Component
Form with validation and state management:
```jsx
const [formData, setFormData] = useState({...});
```

### Services Component
Dynamic service cards rendered from data:
```jsx
{services.map((service) => (...))}
```

## 🎨 Color Palette

- **Green**: `#B9FF66` - Primary accent
- **Dark**: `#191A23` - Primary dark
- **Grey**: `#F3F3F3` - Backgrounds
- **White**: `#FFFFFF` - Light elements
- **Black**: `#000000` - Text

## 🚀 Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

## 📱 Sections

1. **Navigation** - Sticky navbar with smooth scrolling
2. **Hero** - Compelling headline with illustration
3. **Company Logos** - Trusted by major brands
4. **Services** - 6 service cards (SEO, PPC, Social Media, Email, Content, Analytics)
5. **CTA Block** - Call-to-action with illustration
6. **Case Studies** - 3 success stories
7. **Process** - 6-step accordion workflow
8. **Team** - Team member cards
9. **Testimonials** - Client feedback
10. **Contact** - Form with validation
11. **Footer** - Links and newsletter signup

## 🌟 React Features Used

- ✅ Functional Components
- ✅ React Hooks (useState)
- ✅ Event Handlers
- ✅ Conditional Rendering
- ✅ Lists and Keys
- ✅ Forms and Controlled Components
- ✅ Component Composition

## 🎓 Learning Outcomes

This project demonstrates:
- Converting Figma designs to React code
- Component-based architecture
- State management with hooks
- Form handling in React
- Responsive design with CSS
- Best practices for React projects

## 📝 Deployment

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
"homepage": "https://YOUR_USERNAME.github.io/positivus-landing-page"
```

3. Add deploy scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```

4. Deploy:
```bash
npm run deploy
```

### Deploy to Vercel

1. Push to GitHub
2. Import on [Vercel](https://vercel.com)
3. Deploy automatically!

### Deploy to Netlify

1. Push to GitHub
2. Connect repository on [Netlify](https://netlify.com)
3. Deploy!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

- **Design**: [Positivus Landing Page](https://www.figma.com/design/qr4TVfUguNfqJVIEYW2L2L/Positivus-Landing-Page-Design--Community-) (Figma Community)
- **Font**: Space Grotesk by Florian Karsten
- **Development**: Practice project for learning React

## 📧 Contact

For questions or feedback, feel free to reach out or open an issue!

---

**Made with ❤️ and React**
