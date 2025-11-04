# 🚀 How to View Your Website

## Quick Start (Easiest Method)

1. **Simply double-click** `index.html` in Finder
2. It will open in your default web browser
3. Done! 🎉

## Better Method (For Development)

Using a local server gives you a better development experience:

### Option 1: Using Python (Pre-installed on Mac)

```bash
# Navigate to the project folder
cd /Users/Personal/Documents/GitHub/non-gov

# Start a simple HTTP server
python3 -m http.server 8000
```

Then open your browser and go to: `http://localhost:8000`

### Option 2: Using VS Code Live Server

1. Open the project in VS Code
2. Install the "Live Server" extension
3. Right-click on `index.html`
4. Select "Open with Live Server"

### Option 3: Using Node.js

```bash
# Navigate to the project folder
cd /Users/Personal/Documents/GitHub/non-gov

# Use npx (comes with Node.js)
npx http-server -p 8000
```

Then open: `http://localhost:8000`

## 📱 Testing on Different Devices

1. **Desktop**: Open in Chrome, Firefox, Safari, or Edge
2. **Mobile Simulation**: Use browser DevTools (F12 → Device Toggle)
3. **Real Mobile Device**: 
   - Find your computer's local IP address
   - Use the same WiFi network
   - Visit `http://YOUR_IP:8000` on your phone

## 🎨 Making Changes

1. **Edit HTML**: Open `index.html` in your code editor
2. **Edit Styles**: Modify `styles.css`
3. **Edit JavaScript**: Change `script.js`
4. **Refresh** your browser to see changes

## 🔧 What to Try First

1. **Click the accordion** - Try expanding the process steps
2. **Submit the contact form** - See the validation in action
3. **Resize your browser** - Watch it adapt responsively
4. **Try navigation links** - Smooth scroll to sections
5. **Hover over cards** - See the interactive effects

## 📸 Screenshot Ideas

Take screenshots for your portfolio:
- Hero section
- Services grid
- Process accordion
- Team section
- Full page scroll
- Mobile responsive view

## 🎯 Next Steps for Learning

1. **Customize the colors** - Change the CSS variables
2. **Add your own content** - Replace text and images
3. **Experiment with layouts** - Try different CSS approaches
4. **Add new sections** - Practice your HTML skills
5. **Enhance interactions** - Add more JavaScript features

## 🐛 Troubleshooting

**Images not showing?**
- Make sure you're viewing via a local server (not just file://)
- Check that the `images/` folder exists with all SVG files

**Styles not applying?**
- Hard refresh: Cmd + Shift + R (Mac) or Ctrl + Shift + R (Windows)
- Check browser console for errors (F12)

**JavaScript not working?**
- Check browser console for errors
- Make sure `script.js` is loaded at the bottom of `index.html`

## 💡 Tips for Improvement

1. **Add more animations** - Experiment with CSS transitions
2. **Implement a slider** - For the testimonials section
3. **Add a mobile menu** - Hamburger menu for small screens
4. **Form backend** - Connect to a real form service
5. **Performance** - Optimize images and add lazy loading
6. **Accessibility** - Test with screen readers
7. **SEO** - Add meta tags and structured data

## 📚 Learning Resources

- **HTML**: MDN Web Docs
- **CSS**: CSS-Tricks, Flexbox Froggy, Grid Garden
- **JavaScript**: JavaScript.info, freeCodeCamp
- **Responsive Design**: Responsive Web Design by Ethan Marcotte

---

**Have fun exploring and customizing your new landing page! 🎉**

