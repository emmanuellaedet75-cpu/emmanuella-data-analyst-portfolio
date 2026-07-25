# 01_DESIGN_SYSTEM.md

# Emmanuella Edet Portfolio
## Design System

---

## Project Vision

Create a premium personal portfolio website for **Emmanuella Edet**, a Data Analyst and Computer Scientist.

The design should communicate professionalism, confidence, intelligence, simplicity, and attention to detail.

The website should immediately appeal to recruiters hiring for:

- Data Analyst
- Business Intelligence Analyst
- SQL Developer
- Junior Data Scientist
- Reporting Analyst
- Database Administrator
- Graduate Technology Roles

The design should feel premium without unnecessary complexity.

Inspired by:

- Linear
- Apple
- Framer
- Raycast
- Vercel

Never imitate these products directly.
Instead, use them as inspiration for spacing, typography, simplicity, and motion.

---

# Design Philosophy

Less is More.

Every component must have a purpose.

Avoid visual clutter.

Prioritize readability over decoration.

Animations should support the experience rather than distract from it.

The overall impression should be:

- clean
- modern
- elegant
- technical
- recruiter friendly

---

# Brand Personality

Professional

Curious

Analytical

Reliable

Detail-Oriented

Modern

Minimal

Confident

---

# Color Palette

Primary Background

#0C0C0C

Primary Surface

#141414

Secondary Surface

#1C1C1C

Card Background

rgba(255,255,255,0.05)

Glass Background

rgba(255,255,255,0.06)

Glass Border

rgba(255,255,255,0.10)

Primary Text

#FFFFFF

Secondary Text

#D7E2EA

Muted Text

#8B96A5

Accent Blue

#4DA3FF

Accent Purple

#8A5CFF

Success

#38D39F

Border

rgba(255,255,255,.08)

---

# Gradient Library

Hero Gradient

linear-gradient(
180deg,
#FFFFFF 0%,
#C8D4E0 100%
)

Primary Accent

linear-gradient(
135deg,
#4DA3FF,
#8A5CFF
)

Button Gradient

linear-gradient(
135deg,
#246BFD,
#8A5CFF
)

Hover Gradient

linear-gradient(
135deg,
#6AAEFF,
#B589FF
)

Glass Overlay

linear-gradient(
180deg,
rgba(255,255,255,.08),
rgba(255,255,255,.02)
)

---

# Typography

Use Google Font

Kanit

Weights

300

400

500

600

700

800

900

---

# Heading Styles

Hero

Bold

Large

Minimal

Uppercase only when appropriate

Letter spacing slightly condensed

Sub Headings

Semi Bold

Readable

Comfortable spacing

Paragraphs

Maximum width

700px

Line height

1.8

Readable on desktop and mobile

---

# Layout System

Desktop

Maximum Width

1280px

Section Padding

120px

Tablet

Padding

80px

Mobile

Padding

32px

Each section should breathe.

Never allow components to touch screen edges.

---

# Border Radius

Cards

24px

Buttons

999px

Images

28px

Profile Image

32px

Dashboard Cards

20px

---

# Shadows

Use soft shadows only.

Avoid heavy drop shadows.

Example

box-shadow:

0 10px 30px rgba(0,0,0,.30)

---

# Glassmorphism

Use only where appropriate.

Cards should include

background blur

soft border

subtle transparency

Avoid excessive blur.

---

# Buttons

Primary

Gradient background

White text

Rounded pill

Hover lift

Shadow on hover

Secondary

Transparent

Border

White text

Blur background

Hover

Dark overlay

---

# Icons

Use Lucide React

Consistent size

20px

24px

32px

Only use icons that improve clarity.

---

# Cards

Every card should have

rounded corners

glass effect

subtle border

hover animation

soft shadow

smooth transition

Cards include

Skills

Projects

Experience

Services

Education

Certifications

Contact

---

# Images

Use lazy loading.

Maintain aspect ratio.

Rounded corners.

Hover zoom

Maximum quality

Optimized loading

---

# Motion Principles

Animations should feel smooth.

Avoid flashy effects.

Use Framer Motion.

Preferred animations

Fade

Slide Up

Scale

Rotate only for decorative objects

Hover lift

Floating profile image

Scroll reveal

Text reveal

---

# Hover Effects

Cards

Lift 8px

Buttons

Scale 1.04

Images

Scale 1.03

Icons

Rotate slightly

Links

Underline animation

---

# Scroll Behaviour

Smooth scrolling

Section reveal

Navigation highlight

Progress indicator

Sticky navigation

Back to top button

---

# Accessibility

WCAG friendly contrast

Keyboard navigation

ARIA labels

Semantic HTML

Visible focus states

Responsive typography

---

# Performance

Lazy load images

Code splitting

Reusable components

Optimize animations

Compress assets

Avoid unnecessary renders

---

# Responsive Rules

Desktop First Experience

Fully responsive

Tablet optimized

Mobile optimized

No horizontal scrolling

Flexible layouts

Fluid typography using clamp()

---

# Component Rules

Every component should:

be reusable

accept TypeScript interfaces

support animation

support dark theme

follow the color system

follow spacing rules

follow accessibility guidelines

---

# Portfolio Goal

The final result should feel like the personal website of a modern Data Analyst.

It should inspire confidence in recruiters.

It should highlight skills rather than visual effects.

The design should remain easy to update as new projects are added over time.

Always prioritize clarity, simplicity, and professionalism over unnecessary complexity.