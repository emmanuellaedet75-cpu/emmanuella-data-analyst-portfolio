
# 03_PROJECT_STRUCTURE.md

# React Project Architecture

## Project Name

Emmanuella Edet Portfolio

---

# Objective

Build a premium personal portfolio website for Emmanuella Edet using modern React best practices.

The codebase should be clean, modular, scalable, beginner-friendly, and easy to maintain.

This project should showcase data analytics skills rather than frontend complexity.

---

# Technology Stack

Framework

- React 18

Language

- TypeScript

Build Tool

- Vite

Styling

- Tailwind CSS

Animation

- Framer Motion

Icons

- Lucide React

Deployment

- Vercel

Version Control

- Git + GitHub

---

# Folder Structure

src/

assets/

components/

layout/

sections/

hooks/

utils/

types/

data/

styles/

pages/

App.tsx

main.tsx

---

# Assets Folder

Store:

Profile photograph

CV PDF

Project screenshots

Dashboard screenshots

Icons

Background textures

All images should be optimized.

Use lazy loading whenever appropriate.

---

# Components Folder

Reusable UI components only.

Examples:

Button

Card

Section Title

Glass Card

Skill Badge

Project Card

Timeline Item

Counter

Animated Text

Scroll Indicator

Navbar

Footer

Social Icons

Each component should accept TypeScript props.

Avoid duplicated code.

---

# Layout Folder

Contains shared page layouts.

Examples:

Container

Section Wrapper

Navigation

Footer

Spacing Helpers

All layouts must be reusable.

---

# Sections Folder

Each page section should exist as an independent React component.

Examples:

Hero

About

Skills

Experience

Projects

Services

Education

Certifications

Resume

Contact

Each section should export a single component.

---

# Hooks Folder

Custom React hooks only.

Examples:

useScrollProgress

useWindowSize

useParallax

useReveal

Keep hooks reusable.

---

# Utils Folder

Utility functions.

Examples:

Animation helpers

Formatters

Scroll helpers

Theme helpers

Image helpers

Avoid placing business logic inside components.

---

# Types Folder

All TypeScript interfaces.

Examples:

Project

Skill

Experience

Education

Certification

Service

Navigation

Social Links

Contact Information

Every major object should have its own interface.

---

# Data Folder

Static data should live here.

Examples:

skills.ts

projects.ts

experience.ts

education.ts

services.ts

certifications.ts

navigation.ts

socials.ts

This keeps components clean.

---

# Styles Folder

Global styling.

Typography

Utilities

Animations

Scrollbar styling

Custom Tailwind additions

---

# Naming Convention

Use PascalCase

Example

HeroSection.tsx

ProjectCard.tsx

ContactForm.tsx

Hooks

camelCase

Example

useScrollProgress.ts

Files

Meaningful names only.

---

# Import Rules

Prefer absolute imports where supported.

Group imports:

React

Third-party packages

Internal components

Styles

Never create circular imports.

---

# Component Principles

Each component should have one responsibility.

Keep components under approximately 200 lines where practical.

Extract repeated UI into reusable components.

Avoid deeply nested JSX.

---

# State Management

Prefer React hooks.

Use local state whenever possible.

Avoid unnecessary global state.

---

# Animation Rules

Framer Motion only.

Animations should:

Fade

Slide

Scale

Reveal on scroll

Hover smoothly

Avoid excessive animation.

---

# Responsive Design

Mobile First.

Support:

Mobile

Tablet

Desktop

Large screens

Never allow horizontal scrolling.

---

# Image Handling

Use optimized images.

Lazy load large assets.

Maintain aspect ratios.

Provide descriptive alt text.

---

# Accessibility

Semantic HTML.

Keyboard accessible.

Visible focus indicators.

Proper heading hierarchy.

ARIA labels where appropriate.

---

# Performance

Code splitting where useful.

Lazy load sections below the fold.

Minimize re-renders.

Use reusable components.

Compress assets.

---

# SEO

Meaningful page title.

Meta description.

Open Graph tags.

Twitter cards.

Proper heading structure.

---

# Git Workflow

Commit frequently.

Use meaningful commit messages.

Example:

Initial project setup

Create hero section

Add projects section

Improve animations

---

# Deployment

Deploy with Vercel.

The portfolio should build successfully without warnings.

No broken links.

No placeholder content.

---

# Future Scalability

The project must allow Emmanuella to:

Add new projects easily.

Update certifications.

Replace profile photo.

Replace CV.

Add blog posts in future if desired.

Expand services.

Keep maintenance simple.

---

# Final Requirement

Generate clean production-ready React code.

Avoid unnecessary complexity.

Prioritize readability.

The website should be easy for Emmanuella to understand and maintain as she continues learning frontend development.
