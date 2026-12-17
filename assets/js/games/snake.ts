import { Application, Graphics } from 'pixi.js';

interface Point {
  x: number;
  y: number;
}

const host = document.getElementById('snake-game');

if (host) {
  const hostElement = host;
  const gridSize = 10;
  const cellSize = 24;
  const boardSize = gridSize * cellSize;

  let snake: Point[] = [
    { x: gridSize / 2, y: gridSize / 2 }
  ];
  let direction: Point = { x: 1, y: 0 };
  let nextDirection: Point = direction;
  let food = randomFood();
  let score = 0;
  let gameOver = false;
  let elapsed = 0;

  let swipeStart: Point | null = null;

  const app = new Application();

  void app.init({
    width: boardSize,
    height: boardSize,
    background: '#111827',
    antialias: true,
    resolution: window.devicePixelRatio || 1,
    autoDensity: true
  }).then(() => {
    hostElement.replaceChildren(app.canvas);

    const board = new Graphics();
    app.stage.addChild(board);

    window.addEventListener('keydown', handleKeyDown);
    setupTouchControls();

    app.ticker.add((ticker) => {
      elapsed += ticker.deltaMS;

      if (!gameOver && elapsed >= 120) {
        elapsed = 0;
        step();
      }

      drawBoard(board);
    });

    updateStatus();
  });

  function setDirection(requested: Point): void {
    if (gameOver) {
      restart(requested);
      return;
    }

    if (
      requested.x !== -nextDirection.x ||
      requested.y !== -nextDirection.y
    ) {
      nextDirection = requested;
    }
  }

  function handleKeyDown(event: KeyboardEvent): void {
    const directions: Record<string, Point> = {
      ArrowUp: { x: 0, y: -1 },
      w: { x: 0, y: -1 },
      W: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 },
      s: { x: 0, y: 1 },
      S: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 },
      a: { x: -1, y: 0 },
      A: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 },
      d: { x: 1, y: 0 },
      D: { x: 1, y: 0 }
    };

    const requested = directions[event.key];
    if (!requested) return;

    event.preventDefault();
    setDirection(requested);
  }

  function setupTouchControls(): void {
    const directions: Record<string, Point> = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };

    document.querySelectorAll<HTMLButtonElement>('#snake-controls button')
      .forEach((button) => {
        button.addEventListener('pointerdown', (event) => {
          event.preventDefault();
          const requested = directions[button.dataset.direction ?? ''];
          if (requested) setDirection(requested);
        });
      });

    hostElement.addEventListener('pointerdown', (event) => {
      swipeStart = { x: event.clientX, y: event.clientY };
      hostElement.setPointerCapture(event.pointerId);
    });

    hostElement.addEventListener('pointerup', (event) => {
      if (!swipeStart) return;

      const dx = event.clientX - swipeStart.x;
      const dy = event.clientY - swipeStart.y;
      swipeStart = null;

      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;

      if (Math.abs(dx) > Math.abs(dy)) {
        setDirection(dx > 0
          ? directions.right
          : directions.left);
      } else {
        setDirection(dy > 0
          ? directions.down
          : directions.up);
      }
    });

    hostElement.addEventListener('pointercancel', () => {
      swipeStart = null;
    });
  }

  function step(): void {
    direction = nextDirection;

    const head = snake[0];
    const newHead = {
      x: head.x + direction.x,
      y: head.y + direction.y
    };

    const eating = newHead.x === food.x && newHead.y === food.y;
    const bodyToCheck = eating ? snake : snake.slice(0, -1);
    const hitWall =
      newHead.x < 0 ||
      newHead.x >= gridSize ||
      newHead.y < 0 ||
      newHead.y >= gridSize;
    const hitSnake = bodyToCheck.some((point) =>
      point.x === newHead.x && point.y === newHead.y
    );

    if (hitWall || hitSnake) {
      gameOver = true;
      updateStatus();
      return;
    }

    snake.unshift(newHead);

    if (eating) {
      score += 1;
      food = randomFood();
      updateStatus();
    } else {
      snake.pop();
    }
  }

  function randomFood(): Point {
    let candidate: Point;

    do {
      candidate = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize)
      };
    } while (snake?.some((point) =>
      point.x === candidate.x && point.y === candidate.y
    ));

    return candidate;
  }

  function drawBoard(board: Graphics): void {
    board.clear();

    board.rect(food.x * cellSize, food.y * cellSize, cellSize, cellSize)
      .fill('#ef4444');

    snake.forEach((point, index) => {
      board.rect(
        point.x * cellSize + 2,
        point.y * cellSize + 2,
        cellSize - 4,
        cellSize - 4
      ).fill(index === 0 ? '#22c55e' : '#16a34a');
    });
  }

  function updateStatus(): void {
    const status = document.getElementById('snake-status');
    if (!status) return;

    status.textContent = gameOver
      ? `Game over — score ${score}. Tap a direction to restart.`
      : `Score: ${score}`;
  }

  function restart(requestedDirection?: Point): void {
    snake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 }
    ];
    direction = requestedDirection ?? { x: 1, y: 0 };
    nextDirection = direction;
    food = randomFood();
    score = 0;
    gameOver = false;
    updateStatus();
  }
}