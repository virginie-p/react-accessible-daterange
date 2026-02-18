# 📅 React Accessible Range Picker (RARP)

[![npm version](https://img.shields.io/badge/npm-v1.0.0-blue.svg)](https://www.npmjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Accessibility: WCAG 2.1](https://img.shields.io/badge/Accessibility-WCAG%202.1-green.svg)](https://www.w3.org/WAI/standards-guidelines/wcag/)

> **Accessible by design.** An open-source date range picker designed to be as powerful when used with a keyboard as it is with a mouse.

---

## 💡 The Vision

Most date pickers are "mouse-dependent" — visually stunning but functionally inaccessible. **RARP** was built with a **Keyboard-First** philosophy. 

Instead of treating accessibility as an afterthought, we used the [WAI-ARIA Date Picker Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/datepicker/) as our core architectural blueprint. This ensures that power users and users with assistive technologies have the same fluid experience as everyone else.

### Key Features
- **Headless Logic**: Use our hooks to power your own UI components.
- **Hybrid Input**: Support for both grid-based selection and natural language text input.
- **RSC Ready**: Built to work seamlessly with React Server Components and Next.js.
- **Zero Layout Shift**: Optimized for performance and stability.

---

## ♿ Accessibility Specs

RARP implements a robust state machine to handle complex focus management and ARIA live announcements.

### 🎹 Keyboard Navigation
| Key | Action |
| :--- | :--- |
| **Arrows** | Move focus between days in the grid. |
| **PageUp / PageDown** | Switch to the previous or next month. |
| **Alt + PageUp / Down** | Switch to the previous or next year. |
| **Home / End** | Jump to the start or end of the current week. |
| **Enter / Space** | Select the start date, then the end date. |
| **Esc** | Close the picker and return focus to the trigger. |

### 🗣️ Screen Reader Experience
We use dedicated **ARIA Live Regions** to provide real-time feedback:
- *"Selection started: March 12th, 2026 chosen as start date."*
- *"Range confirmed: From March 12th to March 20th, 2026 (9 days)."*
- *"Error: End date cannot be before start date."*

---

## 🚀 Quick Start (Draft)

To use RARP, simply import the `RangePicker` component and provide a label. You can then listen for changes via the `onRangeChange` callback to receive the selected start and end dates.

---

## 🛠️ Architecture

The project is split into two main layers to prevent logic duplication and ensure testability:

1. **`useRangePicker` (Hook)**: A state machine-based hook handling date calculations, validation, and keyboard event listeners.
2. **`RangePickerPrimitive` (Headless Components)**: A set of unstyled, accessible primitives ready to be styled with Tailwind CSS, PandaCSS, or CSS Modules.

---

## 📄 License

This project is licensed under the **MIT License**. It is a clean-room implementation of the W3C WAI-ARIA patterns, independent of any proprietary corporate frameworks.