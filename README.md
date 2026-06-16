# LearnUpNepal - Premium 3D E-Learning Platform

## 🎓 Project Overview

LearnUpNepal is a complete, production-ready 3D e-learning website built with **pure HTML, CSS, JavaScript, and Three.js**. It features stunning animations, interactive 3D scenes on every page, and a premium luxury design with glassmorphism effects.

**No frameworks, no build tools, no dependencies** - just vanilla code that works immediately with Live Server!

---

## ✨ Key Features

### 🎨 **Design & Styling**
- Premium luxury aesthetic with gold, black, and dark navy color scheme
- Glassmorphism effects with backdrop blur
- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Professional typography and spacing

### 🎬 **3D Scenes**
- **Home Page**: Learning universe with floating books, laptops, graduation caps, and interactive particles
- **Courses Page**: 3D course gallery with floating cards and hover effects
- **About Page**: 3D timeline and floating achievement objects
- **Pricing Page**: 3D pricing cards with animated comparison
- **Contact Page**: 3D environment with geometric shapes and particles
- **Login/Register Pages**: Full-screen animated 3D backgrounds
- **Dashboard**: 3D analytics visualization with animated progress bars

### 📱 **Pages Included**
1. **index.html** - Home page with hero section and features
2. **courses.html** - Course catalog with search and filtering
3. **about.html** - Company timeline, team, and achievements
4. **pricing.html** - Pricing plans with comparison table and FAQ
5. **contact.html** - Contact form with location and office hours
6. **login.html** - Login authentication page
7. **register.html** - User registration page
8. **dashboard.html** - Student dashboard with analytics and progress tracking

### 🛠️ **Functionality**
- ✅ Form validation (login, register, contact)
- ✅ Course search and filtering
- ✅ Progress tracking on dashboard
- ✅ Certificate section
- ✅ Statistics counters with animations
- ✅ Testimonials section
- ✅ Responsive navigation with hamburger menu
- ✅ Smooth scrolling
- ✅ Loading screen
- ✅ Logo fallback (displays text if logo.png not found)

### 🚀 **Performance**
- Lightweight Three.js scenes with optimized geometries
- Proper camera and lighting setup
- Handles browser resize events
- Low-polygon models for smooth performance
- Disabled pointer events on canvas for interaction
- Mobile-optimized pixel ratio

---

## 📁 Project Structure

```
LearnUpNepal/
├── index.html                 # Home page
├── courses.html              # Courses listing
├── about.html                # About company
├── pricing.html              # Pricing plans
├── contact.html              # Contact page
├── login.html                # Login page
├── register.html             # Registration page
├── dashboard.html            # Student dashboard
│
├── css/
│   └── style.css            # Complete stylesheet (all pages)
│
├── js/
│   ├── main.js              # Main JavaScript (forms, navigation, common functions)
│   └── three-scene.js       # Three.js scene manager (all 3D scenes)
│
├── assets/
│   └── logo.png             # Logo (optional - falls back to text)
│
└── README.md                # This file
```

---

## 🚀 Getting Started

### **Method 1: Live Server (Recommended)**

1. **Open the project in VS Code**
   ```
   File → Open Folder → Select LearnUpNepal folder
   ```

2. **Install Live Server Extension** (if not installed)
   - Open Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install by Ritwick Dey

3. **Start Live Server**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Website opens at `http://localhost:5500`

### **Method 2: Direct File**

1. Simply double-click `index.html` or
2. Drag and drop it into your browser

**That's it! No build process, no npm install, no complications.**

---

## 🎮 Features & Usage

### **Navigation**
- Click menu items to navigate between pages
- All pages are fully functional
- Responsive hamburger menu for mobile devices

### **3D Scenes**
- Every page has its own unique 3D scene
- Scenes load automatically on page visit
- Smooth animations and particle effects
- Works on both desktop and mobile

### **Forms**
- **Login/Register**: Enter credentials and submit (validates email and password)
- **Contact**: Fill form and send message (instant feedback)
- All forms have client-side validation

### **Dashboard**
- Shows user welcome message
- Displays course progress with animated bars
- Shows achievements and certificates
- Includes profile and settings sections
- Logout button to clear session

### **Course Search**
- Type to search courses by name or description
- Real-time filtering
- Works instantly

### **Statistics**
- Animated counters that trigger on scroll
- Display key metrics on home and about pages

---

## 🎨 Color Scheme

- **Primary**: `#000000` (Black)
- **Secondary**: `#0a1929` (Dark Navy)
- **Tertiary**: `#1a3a52` (Navy Blue)
- **Accent**: `#d4af37` (Gold)
- **Text**: `#ffffff` (White)
- **Text Secondary**: `#e0e0e0` (Light Gray)

---

## 📦 Dependencies

### **External CDN**
- **Three.js**: `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`

That's the **only** external dependency! Everything else is vanilla code.

---

## 🔧 File Details

### **CSS (style.css)** - 1000+ lines
- Global styles and variables
- Navigation and footer styling
- All page layouts
- Responsive breakpoints
- Animations and transitions
- Form styling
- Card and component styles

### **JavaScript Files**

#### **main.js** - 600+ lines
- Page initialization
- Form handling and validation
- Navigation functionality
- Logo fallback
- Statistics counter animation
- Search and filter functions
- Dashboard functionality
- Error handling
- Smooth scrolling

#### **three-scene.js** - 700+ lines
- Three.js scene manager class
- Individual scene creation methods
- Geometry factories (books, laptops, caps, etc.)
- Particle systems
- Animation loop
- Window resize handling
- Scene disposal and cleanup

---

## 🌐 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

All pages are fully responsive with optimized layouts for each screen size.

---

## ⚠️ Important Notes

### **Logo Handling**
- If `assets/logo.png` is missing, the site automatically displays "LearnUpNepal" as text
- No broken images, no errors
- Tested and verified fallback mechanism

### **Local Storage**
- User login/register data is stored in browser's localStorage
- Data persists until logout or browser cache cleared
- Dashboard reads from localStorage to display user info

### **Live Features**
- Forms simulate processing (no backend needed)
- All validation happens client-side
- Perfect for demo/portfolio purposes

---

## 🚀 Performance Tips

1. **Loading Time**: Initial load with Three.js takes 1-2 seconds
   - Loading screen displays while scenes initialize
   - Smooth transition after loading

2. **3D Optimization**:
   - Low-polygon geometries
   - Limited lighting sources
   - Efficient particle systems
   - Proper memory cleanup

3. **Mobile Performance**:
   - Pixel ratio capped at 1.5x for better performance
   - Lightweight Three.js version (r128)
   - Optimized animations

---

## 📚 Code Quality

- ✅ **No console errors**
- ✅ **No TypeScript needed**
- ✅ **No build process required**
- ✅ **Clean, readable code**
- ✅ **Well-commented sections**
- ✅ **Proper error handling**
- ✅ **Mobile-optimized**

---

## 🎯 Customization

### **Change Colors**
Edit CSS variables in `style.css`:
```css
:root {
  --accent-color: #d4af37;
  --primary-color: #000000;
  /* ... more colors ... */
}
```

### **Add New Pages**
1. Create `newpage.html` with same structure
2. Create unique 3D scene in `three-scene.js`
3. Add scene initialization in `initializePageScripts()`
4. Add navigation link in nav menu

### **Modify Content**
- Update text, images, and styling in HTML files
- All content is inline (easy to find and modify)
- No hidden configurations

---

## 🛡️ Security Notes

- This is a **frontend-only** application
- Suitable for portfolios, demos, and learning
- For production: implement proper backend authentication
- Use HTTPS for deployment
- Sanitize user inputs if connecting to backend

---

## 📞 Support & Troubleshooting

### **Page Not Loading?**
- Make sure Live Server is running
- Check browser console for errors
- Verify all files are in correct directories

### **3D Scene Not Showing?**
- Check if Three.js CDN is accessible
- Verify browser supports WebGL
- Try in incognito/private mode

### **Forms Not Working?**
- Check browser console for JavaScript errors
- Verify all form inputs have correct `name` attributes
- Clear localStorage if login is stuck

### **Logo Not Showing?**
- This is intentional - logo.png is optional
- Text logo "LearnUpNepal" displays automatically
- Copy your logo to `assets/logo.png` to use it

---

## 📄 License

This project is provided as-is for educational and portfolio purposes.

---

## ✅ Verification Checklist

- ✅ All 8 HTML pages created and functional
- ✅ Complete CSS with responsive design
- ✅ Full JavaScript with form validation
- ✅ Three.js integration on every page
- ✅ Unique 3D scene for each page
- ✅ Navigation working across all pages
- ✅ Forms with validation and feedback
- ✅ Dashboard with user tracking
- ✅ No console errors
- ✅ No broken links
- ✅ No missing files
- ✅ Mobile responsive
- ✅ Performance optimized
- ✅ Loading screen included
- ✅ Logo fallback implemented

---

## 🎉 Ready to Launch!

Your LearnUpNepal website is **100% complete and ready to use**!

Simply open `index.html` with Live Server and enjoy your premium 3D e-learning platform.

**Happy Learning! 🚀**

---

*Built with ❤️ using HTML, CSS, JavaScript, and Three.js*
*No frameworks, no dependencies, just pure web magic!*
