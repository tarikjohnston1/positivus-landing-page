# 🚀 How to Upload to GitHub

Follow these steps to upload your React project to GitHub:

## Step 1: Install Dependencies

First, install the React dependencies:

```bash
cd /Users/Personal/Documents/GitHub/non-gov
npm install
```

This will install React and all necessary packages.

## Step 2: Test Locally

Make sure everything works:

```bash
npm start
```

Your app should open at `http://localhost:3000`. Check that everything looks good!

## Step 3: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click the **"+"** in the top right → **"New repository"**
3. Name it: `positivus-landing-page` (or whatever you prefer)
4. Add a description: "Digital marketing agency landing page built with React"
5. Choose **Public** or **Private**
6. **DON'T** initialize with README (we already have one!)
7. Click **"Create repository"**

## Step 4: Initialize Git and Push

In your terminal, run these commands:

```bash
# Make sure you're in the project directory
cd /Users/Personal/Documents/GitHub/non-gov

# Initialize git
git init

# Add all files
git add .

# Make your first commit
git commit -m "Initial commit: Positivus landing page in React"

# Add your GitHub repository as remote
# Replace YOUR_USERNAME with your actual GitHub username!
git remote add origin https://github.com/YOUR_USERNAME/positivus-landing-page.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 5: Verify on GitHub

Go to your GitHub repository URL and you should see all your files! 🎉

## 📦 Deploy to GitHub Pages (Optional)

Want to make it live on the internet?

1. **Install gh-pages**:
```bash
npm install --save-dev gh-pages
```

2. **Add to package.json** (already there, just update YOUR_USERNAME):
```json
"homepage": "https://YOUR_USERNAME.github.io/positivus-landing-page"
```

3. **Add deploy scripts to package.json**:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

4. **Deploy**:
```bash
npm run deploy
```

5. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Settings → Pages
   - Source: `gh-pages` branch
   - Your site will be live at: `https://YOUR_USERNAME.github.io/positivus-landing-page`

## 🎯 Future Updates

When you make changes:

```bash
git add .
git commit -m "Description of your changes"
git push
```

To redeploy to GitHub Pages:
```bash
npm run deploy
```

## 🆘 Troubleshooting

**"git: command not found"**
- Install Git from [git-scm.com](https://git-scm.com)

**"Permission denied (publickey)"**
- Set up SSH keys or use HTTPS instead
- Follow: [GitHub SSH Guide](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

**"npm: command not found"**
- Install Node.js from [nodejs.org](https://nodejs.org)

**Files not uploading**
- Make sure you're in the correct directory: `pwd`
- Check git status: `git status`
- Make sure .gitignore isn't blocking files you need

## 📝 What Gets Uploaded

✅ **Uploaded**:
- All source code (src/)
- Public assets (images, index.html)
- package.json
- README.md
- .gitignore

❌ **Not uploaded** (in .gitignore):
- node_modules/ (too big, installed via npm)
- build/ (generated files)
- .DS_Store (Mac system files)

## 🌟 Pro Tips

1. **Write good commit messages**:
   - ✅ "Add contact form validation"
   - ✅ "Fix responsive layout on mobile"
   - ❌ "Update stuff"

2. **Commit often**:
   - After completing a feature
   - Before making big changes
   - When something works!

3. **Use branches** (when you get more comfortable):
   ```bash
   git checkout -b feature-name
   # Make changes
   git commit -m "Add feature"
   git push origin feature-name
   ```

4. **Add a live demo link** to your README

---

**Need help?** Check the [GitHub Docs](https://docs.github.com) or ask! 🚀

