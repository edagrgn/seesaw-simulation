# Seesaw Simulation

A physics-based seesaw simulation built with pure JavaScript, HTML, and CSS.

## Overview

This project simulates a playground seesaw where users can drop objects of random weights (1-10kg) onto the plank. The seesaw balances or tilts based on the torque calculated from the weights and their distances from the pivot point.

## Features

- **Interactive Physics**: Click anywhere on the plank to drop a weight. The simulation calculates torque (`weight * distance`) and updates the tilt angle in real-time.
- **Real-time Stats**:
  - **Left/Right Weight**: Total weight on each side.
  - **Next Weight**: Preview the weight of the next object to be dropped.
  - **Tilt Angle**: Current angle of the seesaw in degrees.
- **Event Logging**: A scrollable history log tracks every dropped object, detailing its weight, side, and distance from the center.
- **Persistent State**: The current state (objects, logs, next weight) is saved to `localStorage`.
- **Dynamic Visualization**:
  - Smooth, bouncy transitions for the tilting animation.
  - "Drop-in" animations for new objects.
  - Visual scaling of objects based on their weight (heavier objects are larger).
  - Color-coded objects for visual variety.
- **Premium Aesthetics**: Designed with modern UI principles, including gradients, soft shadows, and glassmorphism effects.

## Design Decisions & Thought Process

### Core Logic
The core physics relies on the principle of torque: $\tau = F \times d$.
- The plank is treated as a 1D line of length 400px.
- The pivot is at the center (200px).
- When a user clicks, we calculate the distance from the center.
- The tilt angle is determined by the difference in torque between the right and left sides.
- To prevent extreme rotation, the angle is clamped between -30 and +30 degrees.

### Visual Handling
- **CSS Transitions**: Instead of using a physics engine loop (like `requestAnimationFrame`), I opted for CSS transitions (`transition: transform 0.8s ...`) to handle the rotation. This provides a smooth, "damped" feel without complex JS physics code.
- **Object Placement**: Objects are placed using `absolute` positioning relative to the plank. This ensures they rotate *with* the plank automatically as it tilts.

### Trade-offs
- **Click Precision**: Clicking on a rotated HTML element can sometimes be tricky regarding coordinate mapping. I used `e.offsetX` which, in most modern browsers, provides the coordinate relative to the target element's top-left corner, effectively handling the rotation for us. This ensures that if you click "visually" on a spot, the object appears exactly there.
- **Physics Simplification**: The tilt is proportional to the torque difference rather than simulating angular acceleration and momentum. This was a conscious choice to meet the "simulation" requirement while keeping the implementation simple and robust as per the "no external libraries" rule.

## AI Usage

This project was implemented with the assistance of an AI coding assistant.
- **Code Generation**: The AI helped generate the initial HTML structure, CSS styling for the "premium" look, and the JavaScript logic for state management and torque calculation.
- **Logic Verification**: The AI assisted in verifying the torque calculations and ensuring the coordinate mapping for clicks was correct.

## How to Run

1. Clone the repository.
2. Open `index.html` in any modern web browser.
3. Enjoy!
