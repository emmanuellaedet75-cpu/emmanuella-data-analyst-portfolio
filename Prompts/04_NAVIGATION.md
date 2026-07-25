# 04_NAVIGATION.md

# Navigation Specification

---

## Objective

Create a premium, responsive navigation bar for the personal portfolio website of **Emmanuella Edet**, a Data Analyst and Computer Scientist.

The navigation should feel elegant, modern, and unobtrusive while making it easy for recruiters to explore the portfolio.

---

# Personal Information

Read the uploaded CV from the **Assets** folder.

Use it as the primary source of truth for all personal information.

Read the uploaded professional photograph from the **Assets** folder.

Do not use placeholder names or generic content.

Display:

**Emmanuella Edet**

as the portfolio owner.

---

# Navigation Position

Sticky navigation.

Always visible.

Top of the page.

Highest z-index.

Never overlap important content.

---

# Navigation Background

Initial State

Transparent background.

No border.

After Scrolling

Apply glassmorphism.

Background:

rgba(12,12,12,0.75)

Backdrop blur.

Soft bottom border.

Smooth transition.

---

# Logo

Display:

Emmanuella Edet

Use bold typography.

Clickable.

Returns to the Hero section.

Hover effect:

Slight opacity change.

---

# Desktop Navigation

Display links horizontally.

Spacing should be generous.

Align links to the right.

Navigation links:

Home

About

Skills

Experience

Projects

Services

Education

Resume

Contact

Each link should smoothly scroll to its section.

---

# Mobile Navigation

Replace desktop links with a hamburger menu.

Animate the menu opening using Framer Motion.

The mobile menu should slide in smoothly.

Close automatically when a link is selected.

Support touch interaction.

---

# Active Section Indicator

Highlight the currently visible section.

Use the primary accent gradient or accent blue.

Animate the transition smoothly.

Only one navigation item should appear active at a time.

---

# Hover Effects

Navigation links should:

Fade slightly.

Animate an underline or bottom border.

Transition duration:

200–300ms.

Avoid excessive effects.

---

# Buttons

Include a prominent "Download CV" button.

Read the CV file from the Assets folder.

Link directly to the uploaded PDF.

Style:

Rounded pill.

Gradient background.

White text.

Subtle shadow.

Hover lift.

On mobile, place this button inside the slide-out menu.

---

# Resume Shortcut

Clicking "Resume" should smoothly scroll to the Resume section.

The Download CV button should always download or open the uploaded CV.

---

# Scroll Behaviour

Enable smooth scrolling.

Navigation should never jump abruptly.

Maintain the active section while scrolling.

---

# Accessibility

Use semantic <nav> markup.

Keyboard accessible.

Visible focus states.

ARIA labels for navigation and menu button.

Ensure sufficient contrast.

---

# Responsiveness

Desktop

Horizontal layout.

Tablet

Adaptive spacing.

Mobile

Hamburger menu.

No horizontal scrolling.

---

# Performance

Avoid unnecessary re-renders.

Use reusable React components.

Animate efficiently with Framer Motion.

---

# Styling

Follow the Design System defined in:

01_DESIGN_SYSTEM.md

Follow the Global Layout defined in:

03_GLOBAL_LAYOUT.md

Maintain visual consistency across the entire website.

---

# Final Instruction

Generate a modern recruiter-focused navigation bar that reflects professionalism, simplicity, and confidence.

The navigation should integrate seamlessly with the rest of the portfolio and remain easy for Emmanuella to update in the future.