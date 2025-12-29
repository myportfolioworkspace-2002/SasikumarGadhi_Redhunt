# Data Engineer Portfolio

## Project Overview
This is a modern, responsive personal portfolio website designed specifically for Data Engineers. It features a clean, effective design with smooth scrolling animations, a responsive layout, and sections to showcase skills, experience, and projects.

## Project Structure
The project consists of three main files:

- **`index.html`**: The main structure of the website. It contains all the content (text, links, project details) and the layout of the sections (Hero, About, Skills, Experience, Projects, Contact).
- **`style.css`**: Handles the visual styling of the website. It defines the colors, fonts, spacing, layout grids, and responsive behavior for different screen sizes.
- **`script.js`**: Contains the logic for interactive elements, such as the mobile hamburger menu, scroll animations, and the mouse movement parallax effect in the hero section.

## Features
- **Responsive Design**: Works on desktops, tablets, and mobile devices.
- **Modern UI**: Uses a "Cyber-Minimalist" aesthetic with dark mode, glowing accents, and glassmorphism effects.
- **Animations**: Elements fade and slide in as you scroll (Intersection Observer).
- **Interactive**: Mobile navigation menu and subtle parallax effects.

## How to Customize
Here is a guide on where to modify specific parts of the website:

### 1. Changing Personal Information
Open **`index.html`** and locate the following sections:
- **Name**: Line 49 (`<h1 class="hero-title">Sasikumar Gadhi</h1>`)
- **Role/Title**: Line 50 (`<h2 class="hero-role">...</h2>`)
- **Description**: Line 51
- **Contact Info**: Lines 56-59 (Location, Email, Phone)

### 2. Updating content (Experience, Projects, Education)
- **Experience**: Look for the `<section id="experience">` in **`index.html`**. Each job is wrapped in a `<div class="timeline-item">`.
- **Projects**: Look for `<section id="projects">`. Each project is in a `<div class="project-card">`.
- **Skills**: Look for `<section id="skills">`. Update the lists inside the `<p>` tags within each `.skill-card`.

### 3. Changing Colors and Fonts
Open **`style.css`**. At the very top, you will see a `:root` section. This is where the global variables are defined:
```css
:root {
    --bg-void: #030407;      /* Main background color */
    --text-primary: #f0f2f5; /* Main text color */
    --accent-lime: #cdff50;  /* Key accent color (Green/Lime) */
    --accent-indigo: #4c35de;/* Secondary accent color (Purple/Blue) */
    ...
}
```
Change these hex codes to update the color scheme across the entire site instantly.

### 4. modifying Animations
Open **`script.js`**.
- To change how elements appear on scroll, check the `IntersectionObserver` setup.
- To disable the mouse parallax effect (moving background), remove or comment out the section starting at line 48 (`// Parallax Effect for Hero`).

## How to Run
Simply open the `index.html` file in any modern web browser (Chrome, Firefox, Safari, Edge). No installation or server is required for basic viewing.
