# Profile Images Setup Instructions

## Required Actions

To complete the profile image integration, you need to manually save your two profile images:

### 1. Save the first image (for Hero section):
- Save the first profile image (the one you want in the hero section) as:
  `public/images/profile-hero.jpg`

### 2. Save the second image (for About/Contact sections):
- Save the second profile image as:
  `public/images/profile-about.jpg`

## What I've Updated

✅ **Hero Section** (`src/components/HeroSection.jsx`):
- Added a beautiful animated profile image with rotating gradient border
- Implemented floating decorative elements around the image
- Created a responsive 2-column layout (image + text)
- Added smooth animations and hover effects

✅ **About Section** (`src/components/AboutSection.jsx`):
- Added profile image with rounded corners and gradient border
- Implemented rotating decorative elements
- Updated layout to 3-column grid for better visual balance
- Moved skills section below for better flow

✅ **Contact Section** (`src/components/ContactSection.jsx`):
- Updated image path to use the new profile image
- Added proper fallback to existing image if new one fails to load

## Features Added

- **Animated borders**: Rotating gradient borders around profile images
- **Hover effects**: Scale animations on hover
- **Floating elements**: Decorative circles that animate around images
- **Responsive design**: Images adapt to different screen sizes
- **Fallback system**: If new images aren't found, falls back to existing profile.jpg

## Next Steps

1. Save your images to the specified paths
2. Test the portfolio to see the new profile images in action
3. The images will automatically appear with all the animations and effects

## File Structure
```
public/
├── images/
│   ├── profile-hero.jpg     (your first image - for hero section)
│   └── profile-about.jpg    (your second image - for about/contact)
└── profile.jpg              (existing fallback image)
```
