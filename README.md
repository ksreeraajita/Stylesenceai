# StyleSense.ai - AI Personal Fashion Stylist

A production-ready hackathon website that provides AI-powered personal fashion styling recommendations based on user characteristics and preferences.

## 🚀 Features

### Core Functionality
- **Phone Authentication**: Mock OTP-based sign-in system
- **Dynamic Theme Switching**: Masculine (dark blue) and feminine (pastel) themes
- **AI Image Analysis**: Mock skin tone and body type detection from uploaded photos
- **Personal Style Profiling**: Multi-select style preferences and demographic data
- **Event-Based Recommendations**: Outfit suggestions for various occasions
- **Budget-Conscious Shopping**: Filtered recommendations based on budget ranges
- **Complete Shopping Integration**: Realistic e-commerce links from major Indian platforms

### User Experience
- **Progressive Web App**: Smooth transitions and animations
- **Mobile Responsive**: Works perfectly on all device sizes
- **Intuitive Navigation**: Step-by-step guided flow
- **Visual Feedback**: Hover effects, loading states, and micro-interactions
- **Persistent Profile**: User data maintained across sessions

## 🎯 Complete User Flow

### 1. Landing Page
- Futuristic gradient design with floating animations
- Single CTA: "Sign In" button

### 2. Sign In (Level 0)
- Phone number input
- Name collection
- Mock OTP verification (123456)

### 3. Gender Selection (Level 1)
- Male/Female selection
- Automatic theme switching:
  - Male → Dark blue/navy/charcoal theme
  - Female → Soft pastel theme (lavender, blush, beige, mint)

### 4. Image Analysis (Level 2)
- Photo upload interface
- Mock AI analysis for:
  - Skin tones: Very Fair, Fair, Wheatish, Medium, Deep
  - Male body types: Skinny, Fit, Bulky
  - Female body types: Skinny, Pear-shaped, Rectangular, Chubby

### 5. Personal Style (Level 3)
- Age input
- Multi-select style preferences:
  - Modern Minimalist
  - Streetwear
  - Old School
  - Traditional
  - Artsy

### 6. Profile Dashboard
- User profile summary panel
- Event styling CTA
- Visual aesthetic elements

### 7. Event Styling Flow
- **Event Selection**: Party, College Fest, Friends Meetup, Family Gathering, Festival, Date, Casual Day, Professional Meeting, Trip
- **Budget Input**: ₹1000-3000, ₹3000-6000, ₹6000+
- **AI Recommendations**: Complete outfit with explanations
- **Shopping Links**: Myntra, Amazon, Flipkart, AJIO, Savana
- **Accessories & Footwear**: Complementary items with shopping links

## 🧠 AI Recommendation Engine

### Algorithm Logic
The AI considers all user parameters together:
- **Gender**: Determines product categories and styling approach
- **Skin Tone**: Color palette recommendations
- **Body Type**: Fit and cut suggestions
- **Age**: Age-appropriate styling
- **Style Preferences**: Personal taste alignment
- **Occasion**: Event-appropriate recommendations
- **Budget**: Price filtering and value optimization

### Recommendation Types
- **Complete Outfits**: Top + Bottom + Layer (if needed)
- **Color Reasoning**: Scientific color theory based on skin undertones
- **Fit Reasoning**: Body type-specific tailoring recommendations
- **Style Tips**: Personalized fashion advice

## 🛍 Shopping Integration

### Supported Platforms
- **Myntra** - Fashion and lifestyle
- **Amazon** - Wide product range
- **Flipkart** - Budget-friendly options
- **AJIO** - Trendy and contemporary
- **Savana** - Ethnic and traditional wear

### Product Categories
- **Tops**: Shirts, T-shirts, Kurtis, Blouses, Tunics
- **Bottoms**: Jeans, Trousers, Skirts, Palazzos, Leggings
- **Accessories**: Watches, Jewelry, Bags, Sunglasses, Belts
- **Footwear**: Shoes, Sandals, Heels, Sneakers, Flats

## 🎨 Design System

### Themes
- **Neutral Theme**: Initial landing state
- **Masculine Theme**: Dark blue (#1e3a8a), navy (#1e293b), charcoal accents
- **Feminine Theme**: Lavender (#e9d5ff), blush (#fce7f3), mint accents

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Hierarchy**: Clear heading structure with consistent sizing

### Animations
- **Fade In**: Smooth page transitions
- **Slide In**: Panel animations
- **Floating**: Subtle element movement
- **Pulse**: CTA attention effects
- **Hover**: Interactive feedback

## 🛠 Technology Stack

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **Tailwind CSS**: Utility-first framework (via CDN)
- **JavaScript ES6+**: Modern application logic
- **Font Awesome**: Icon library

### Architecture
- **Single Page Application**: No page reloads
- **Component-Based**: Modular code structure
- **State Management**: Centralized user profile
- **Event-Driven**: Interactive user interface

### Data Management
- **Local State**: User profile in JavaScript object
- **Mock APIs**: Simulated backend responses
- **Shopping Database**: Comprehensive product catalog

## 📱 Responsive Design

### Breakpoints
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

### Mobile Optimizations
- Touch-friendly buttons
- Readable typography
- Optimized layouts
- Smooth scrolling

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools required (runs directly in browser)

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start using StyleSense.ai immediately!

### File Structure
```
style.ai/
├── index.html          # Main application
├── app.js             # Application logic
└── README.md          # Documentation
```

## 🎯 Hackathon Readiness

### Demo Features
- **Complete User Journey**: End-to-end functionality
- **Mock Data**: Realistic product catalog
- **Smooth UX**: Professional animations and transitions
- **Mobile Ready**: Works on all devices
- **No Setup Required**: Open and run immediately

### Presentation Points
- **AI Integration**: Mock image analysis and recommendations
- **Personalization**: Complete user profiling
- **E-commerce Integration**: Real shopping links
- **Modern UI/UX**: Premium design aesthetic
- **Scalability**: Clean architecture for future enhancements

## 🔮 Future Enhancements

### Backend Integration
- Real AI image analysis (OpenAI Vision API)
- User authentication and data persistence
- Real-time inventory from e-commerce APIs
- Recommendation machine learning model

### Advanced Features
- Virtual try-on technology
- Style community and social features
- Personal shopper consultations
- Size prediction algorithms
- Trend forecasting integration

### Business Features
- Affiliate marketing integration
- Premium subscription tiers
- Brand partnerships
- Analytics dashboard
- A/B testing framework

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to help improve StyleSense.ai!

---

**StyleSense.ai** - Your AI Personal Fashion Stylist 🚀
