# ANSWERS

## 1\. How to run

### Local Setup

1. Download the project files.
2. Extract the ZIP archive.
3. Open `index.html` in a modern web browser.

No dependencies or installations are required.

### Deployed URL

Not deployed for this submission.

\---

## 2\. Stack \& Design Choices

### Why this stack?

I chose Vanilla HTML, CSS, and JavaScript because the application is relatively small and does not require a framework. This keeps the project lightweight, easy to review, and quick to run without any build process.

### Design Decision 1

I used a two-column layout on larger screens, with inputs on one side and results on the other. This allows users to see calculations update instantly while editing values without scrolling.

### Design Decision 2

The selected tip percentage button is visually highlighted. This gives immediate feedback about which tip value is currently active and reduces confusion when switching between preset percentages and a custom value.

\---

## 3\. Responsive \& Accessibility

### Responsive Behavior

#### 360px Mobile Screen

The layout stacks vertically into a single column. Inputs appear first, followed by the results panel.

#### 1440px Laptop Screen

The layout changes to a two-column grid so inputs and results remain visible at the same time.

### Accessibility Consideration Implemented

All form fields use associated labels and can be reached using keyboard navigation (Tab key). Visible focus styles help keyboard users identify the currently selected element.

### Accessibility Consideration Not Implemented

Screen-reader live announcements for changing calculation values were not implemented due to time constraints. Given more time, I would add ARIA live regions to announce updated totals.

\---

## 4\. AI Usage

GPT used to understand the logic.

## 5\. Honest Gap

One area that could be improved is handling extremely large numbers and edge cases with more sophisticated formatting and testing.

With an additional day, I would:

* Add automated tests.
* Add ARIA live regions.
* Improve number formatting using Intl.NumberFormat.
* Add smoother transitions and micro-interactions.

