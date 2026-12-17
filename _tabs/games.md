---
layout: page
title: Games
icon: fas fa-gamepad
order: 5
---

This is a work in progress of applications written using [Pixijs](https://pixijs.com/)

## Snake

<p id="snake-status" aria-live="polite">Score: 0</p>

<div id="snake-game" aria-label="Snake game"></div>

<div id="snake-controls" aria-label="Snake controls">
  <button type="button" data-direction="up" aria-label="Move up">▲</button>
  <button type="button" data-direction="left" aria-label="Move left">◀</button>
  <button type="button" data-direction="down" aria-label="Move down">▼</button>
  <button type="button" data-direction="right" aria-label="Move right">▶</button>
</div>

<p><small>Use the arrow keys, W/A/S/D, swipe, or the buttons to move.</small></p>

<style>
  #snake-game {
    max-width: 100%;
    overflow-x: auto;
    touch-action: none;
  }

  #snake-game canvas {
    display: block;
    max-width: 100%;
    height: auto;
  }

  #snake-controls {
    display: grid;
    grid-template-columns: repeat(3, 3.5rem);
    grid-template-rows: repeat(2, 3.5rem);
    justify-content: center;
    gap: 0.35rem;
    margin-top: 0.75rem;
    user-select: none;
  }

  #snake-controls button {
    font-size: 1.2rem;
    touch-action: manipulation;
  }

  #snake-controls button[data-direction="up"] {
    grid-column: 2;
    grid-row: 1;
  }

  #snake-controls button[data-direction="left"] {
    grid-column: 1;
    grid-row: 2;
  }

  #snake-controls button[data-direction="down"] {
    grid-column: 2;
    grid-row: 2;
  }

  #snake-controls button[data-direction="right"] {
    grid-column: 3;
    grid-row: 2;
  }
</style>

<script
  type="module"
  src="{{ '/assets/js/dist/games/snake.min.js' | relative_url }}">
</script>