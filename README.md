# Dice Game

A simple dice game in the browser: press the button and the page announces
the winner. A learning project. (The interface is in Russian.)

🔗 Live demo: https://iaroslav-tereshchenko.github.io/dice/

## How it works

Each throw generates two random numbers from 1 to 6. The first player
gets the red die, the second one the blue die. The heading shows who won
(or a draw) and takes the color of the winner.

## Tech stack

HTML, CSS, vanilla JavaScript

## What I practiced

- Selecting DOM elements with `data-` attributes
- Handling events with `addEventListener`
- Generating random numbers with `Math.random`
- Rendering HTML dynamically with template literals and `insertAdjacentHTML`
- Comparing values with conditionals and updating text and styles from JS
- SVG sprites for icons (`<use href="sprites.svg#...">`)
- Modern CSS: nesting, `linear-gradient` background, Flexbox, `currentColor`-style icon coloring

## Possible improvements

- Dice roll animation
- Score counter across several rounds
- Names for the players

![Dice game](screenshots/desktop_view.webp)
