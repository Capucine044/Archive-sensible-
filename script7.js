const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const levelLabel = document.getElementById("levelLabel");

const projectModal = document.getElementById("projectModal");
const projectNumber = document.getElementById("projectNumber");
const projectTitle = document.getElementById("projectTitle");
const projectArtist = document.getElementById("projectArtist");
const projectImage = document.getElementById("projectImage");
const projectText = document.getElementById("projectText");
const nextLevelButton = document.getElementById("nextLevelButton");

const winScreen = document.getElementById("winScreen");
const projectLinksList = document.getElementById("projectLinksList");
const restartButton = document.getElementById("restartButton");
const restartGameButton = document.getElementById("restartGameButton");
const restartGameButtonTop = document.getElementById("restartGameButtonTop");

const leftButton = document.getElementById("leftButton");
const rightButton = document.getElementById("rightButton");
const jumpButton = document.getElementById("jumpButton");

const GRAVITY = 0.65;
const MOVE_SPEED = 4.2;
const JUMP_FORCE = -12.5;

const projects = [
  {
    number: "Projet 01",
    title: "Rhythm 0",
    artist: "Marina Abramović — 1974",
    image: "images/rhythm0.jpg",
    text: "Pendant six heures, Marina Abramović se place passivement devant 72 objets, dont un couteau et une arme, que le public peut utiliser sur elle. La performance révèle l’agressivité, la vulnérabilité et la responsabilité du spectateur.",
    theme: "corps",
    enemy: "weapon",
    link: "https://www.moma.org/collection/works/88935"
  },
  {
    number: "Projet 02",
    title: "Ever Is Over All",
    artist: "Pipilotti Rist — 1997",
    image: "images/ever-is-over-all.jpg",
    text: "Dans cette installation vidéo, une femme marche joyeusement dans la rue en brisant des vitres avec une grande fleur, tandis que des fleurs rouges occupent l’autre projection. L’œuvre mêle douceur, transgression et révolte féministe.",
    theme: "couleur",
    enemy: "flower",
    link: "https://www.pipilottirist.net/en/work/ever-is-over-all/"
  },
  {
    number: "Projet 03",
    title: "Pixel Forest",
    artist: "Pipilotti Rist — 2012–2016",
    image: "images/pixel-forest.jpg",
    text: "Pixel Forest est une installation immersive composée de milliers de LED suspendues. Le spectateur entre littéralement dans l’image, entouré de lumière, de couleur et de vidéo : une forêt de pixels habitable.",
    theme: "immersion",
    enemy: "pixel",
    link: "https://www.pipilottirist.net/en/work/pixel-forest/"
  },
  {
    number: "Projet 04",
    title: "Madotsuki the Dreamer",
    artist: "Ismäel Joffroy Chandoutis",
    image: "images/madotsuki.jpg",
    text: "L’œuvre suit un homme qui cumule près de 74 personnalités en ligne, aux positions politiques contradictoires. Elle interroge la fragmentation de l’identité à l’ère des réseaux sociaux, où les profils deviennent masques, rôles ou refuges.",
    theme: "identite",
    enemy: "computer",
    link: "https://www.imdb.com/title/tt20970928/"
  },
  {
    number: "Projet 05",
    title: "Manifeste cyborg",
    artist: "Donna Haraway — 1985",
    image: "images/cyborg.jpg",
    text: "Le cyborg est une créature à la frontière entre l’organisme et la machine. Dans son Manifeste cyborg, Donna Haraway utilise cette figure pour défaire les oppositions entre nature et culture, humain et machine, et repenser le féminisme à l’ère technologique.",
    theme: "cyborg",
    enemy: "robot",
    link: "https://en.wikipedia.org/wiki/A_Cyborg_Manifesto"
  },
  {
    number: "Projet 06",
    title: "Pulse",
    artist: "Kiyoshi Kurosawa — 2001",
    image: "images/pulse.jpg",
    text: "Dans Pulse, Internet devient un espace hanté par la solitude et la disparition. Le film explore le paradoxe d’une époque hyperconnectée où la technologie promet le lien tout en produisant l’isolement.",
    theme: "reseau",
    enemy: "ghostComputer",
    link: "https://www.imdb.com/title/tt0286791/"
  },
  {
    number: "Projet 07",
    title: "OFF",
    artist: "Mortis Ghost — 2008",
    image: "images/off.jpg",
    text: "OFF est un RPG indépendant dans lequel le Batteur est envoyé purifier un monde étrange et désespéré. Le jeu transforme la purification en question morale : purifier, est-ce sauver ou détruire ?",
    theme: "jeu",
    enemy: "baseball",
    link: "https://offgame.fandom.com/wiki/OFF_Wiki"
  }
];

const levels = [
  {
    theme: "corps",
    platforms: [
      { x: 0, y: 500, w: 300, h: 40 },
      { x: 360, y: 440, w: 150, h: 20 },
      { x: 580, y: 380, w: 150, h: 20 },
      { x: 800, y: 460, w: 160, h: 40 },
      { x: 940, y: 300, w: 20, h: 240 }
    ],
    enemies: [
      { x: 420, y: 400, minX: 380, maxX: 500 },
      { x: 640, y: 340, minX: 600, maxX: 720 }
    ],
    spikes: [{ x: 720, y: 520, w: 60, h: 20 }],
    goal: { x: 880, y: 380, w: 40, h: 80 }
  },
  {
    theme: "couleur",
    platforms: [
      { x: 0, y: 500, w: 220, h: 40 },
      { x: 300, y: 450, w: 120, h: 20 },
      { x: 500, y: 390, w: 120, h: 20 },
      { x: 700, y: 450, w: 120, h: 20 },
      { x: 880, y: 500, w: 80, h: 40 },
      { x: 940, y: 300, w: 20, h: 240 }
    ],
    enemies: [
      { x: 330, y: 410, minX: 300, maxX: 420 },
      { x: 730, y: 410, minX: 700, maxX: 820 }
    ],
    spikes: [{ x: 540, y: 520, w: 80, h: 20 }],
    goal: { x: 900, y: 420, w: 40, h: 80 }
  },
  {
    theme: "immersion",
    platforms: [
      { x: 0, y: 500, w: 180, h: 40 },
      { x: 250, y: 460, w: 100, h: 20 },
      { x: 420, y: 400, w: 100, h: 20 },
      { x: 590, y: 340, w: 100, h: 20 },
      { x: 760, y: 420, w: 120, h: 20 },
      { x: 920, y: 500, w: 40, h: 40 },
      { x: 940, y: 300, w: 20, h: 240 }
    ],
    enemies: [
      { x: 450, y: 360, minX: 420, maxX: 520 },
      { x: 790, y: 380, minX: 760, maxX: 880 }
    ],
    spikes: [{ x: 640, y: 520, w: 80, h: 20 }],
    goal: { x: 920, y: 420, w: 40, h: 80 }
  },
  {
    theme: "identite",
    platforms: [
      { x: 0, y: 500, w: 200, h: 40 },
      { x: 280, y: 470, w: 100, h: 20 },
      { x: 460, y: 420, w: 100, h: 20 },
      { x: 640, y: 470, w: 100, h: 20 },
      { x: 820, y: 400, w: 120, h: 20 },
      { x: 940, y: 300, w: 20, h: 240 }
    ],
    enemies: [
      { x: 300, y: 430, minX: 280, maxX: 380 },
      { x: 660, y: 430, minX: 640, maxX: 740 }
    ],
    spikes: [{ x: 500, y: 520, w: 70, h: 20 }],
    goal: { x: 880, y: 320, w: 40, h: 80 }
  },
  {
    theme: "cyborg",
    platforms: [
      { x: 0, y: 500, w: 240, h: 40 },
      { x: 320, y: 450, w: 110, h: 20 },
      { x: 510, y: 390, w: 110, h: 20 },
      { x: 700, y: 450, w: 110, h: 20 },
      { x: 880, y: 500, w: 80, h: 40 },
      { x: 940, y: 300, w: 20, h: 240 }
    ],
    enemies: [
      { x: 350, y: 410, minX: 320, maxX: 430 },
      { x: 730, y: 410, minX: 700, maxX: 810 }
    ],
    spikes: [{ x: 540, y: 520, w: 90, h: 20 }],
    goal: { x: 900, y: 420, w: 40, h: 80 }
  },
  {
    theme: "reseau",
    platforms: [
      { x: 0, y: 500, w: 180, h: 40 },
      { x: 260, y: 440, w: 100, h: 20 },
      { x: 440, y: 480, w: 100, h: 20 },
      { x: 620, y: 400, w: 100, h: 20 },
      { x: 800, y: 460, w: 140, h: 20 },
      { x: 940, y: 300, w: 20, h: 240 }
    ],
    enemies: [
      { x: 280, y: 400, minX: 260, maxX: 360 },
      { x: 640, y: 360, minX: 620, maxX: 720 }
    ],
    spikes: [{ x: 460, y: 520, w: 60, h: 20 }],
    goal: { x: 880, y: 380, w: 40, h: 80 }
  },
  {
    theme: "jeu",
    platforms: [
      { x: 0, y: 500, w: 200, h: 40 },
      { x: 280, y: 460, w: 100, h: 20 },
      { x: 460, y: 400, w: 100, h: 20 },
      { x: 640, y: 460, w: 100, h: 20 },
      { x: 820, y: 400, w: 120, h: 20 },
      { x: 940, y: 300, w: 20, h: 240 }
    ],
    enemies: [
      { x: 300, y: 420, minX: 280, maxX: 380 },
      { x: 480, y: 360, minX: 460, maxX: 560 },
      { x: 660, y: 420, minX: 640, maxX: 740 }
    ],
    spikes: [{ x: 540, y: 520, w: 60, h: 20 }],
    goal: { x: 880, y: 320, w: 40, h: 80 }
  }
];

const themeColors = {
  corps: {
    sky: "#2a0a12",
    ground: "#7a1626",
    accent: "#ff4d6a"
  },
  couleur: {
    sky: "#bfe7f5",
    ground: "#0b5f4a",
    accent: "#ff9ec4"
  },
  immersion: {
    sky: "#071a18",
    ground: "#0b5f4a",
    accent: "#7dff9f"
  },
  identite: {
    sky: "#07070d",
    ground: "#2f333a",
    accent: "#c78bff"
  },
  cyborg: {
    sky: "#1b1d22",
    ground: "#4d5560",
    accent: "#ffc6d9"
  },
  reseau: {
    sky: "#07070a",
    ground: "#22242c",
    accent: "#ff4d4d"
  },
  jeu: {
    sky: "#141418",
    ground: "#3a3a40",
    accent: "#ffd166"
  }
};

let currentLevel = 0;
let keys = {};
let gameRunning = true;

const player = {
  x: 40,
  y: 420,
  w: 28,
  h: 42,
  vx: 0,
  vy: 0,
  onGround: false,
  facing: 1
};

function loadLevel(index) {
  const level = levels[index];

  player.x = 40;
  player.y = 420;
  player.vx = 0;
  player.vy = 0;
  player.onGround = false;
  player.facing = 1;

  level.enemies.forEach(enemy => {
    enemy.currentX = enemy.x;
    enemy.direction = 1;
    enemy.speed = 1.4;
  });

  levelLabel.textContent = `Niveau ${index + 1} / ${levels.length}`;

  gameRunning = true;
}

function restartCurrentLevel() {
  loadLevel(currentLevel);
}

function restartGame() {
  currentLevel = 0;
  restartCurrentLevel();
}

function rectCollide(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function updatePlayer(level) {
  if (keys.left) {
    player.vx = -MOVE_SPEED;
    player.facing = -1;
  } else if (keys.right) {
    player.vx = MOVE_SPEED;
    player.facing = 1;
  } else {
    player.vx *= 0.75;
  }

  if ((keys.jump || keys.up) && player.onGround) {
    player.vy = JUMP_FORCE;
    player.onGround = false;
  }

  player.vy += GRAVITY;
  player.x += player.vx;
  player.y += player.vy;

  player.onGround = false;

  level.platforms.forEach(platform => {
    const playerBox = {
      x: player.x,
      y: player.y,
      w: player.w,
      h: player.h
    };

    if (rectCollide(playerBox, platform)) {
      if (player.vy > 0 && player.y + player.h - player.vy <= platform.y + 4) {
        player.y = platform.y - player.h;
        player.vy = 0;
        player.onGround = true;
      } else if (player.vy < 0) {
        player.y = platform.y + platform.h;
        player.vy = 0;
      }
    }
  });

  if (player.x < 0) {
    player.x = 0;
  }

  if (player.x + player.w > canvas.width) {
    player.x = canvas.width - player.w;
  }

  if (player.y > canvas.height + 100) {
    loseLife();
  }
}

function updateEnemies(level) {
  level.enemies.forEach(enemy => {
    enemy.currentX += enemy.speed * enemy.direction;

    if (enemy.currentX <= enemy.minX) {
      enemy.currentX = enemy.minX;
      enemy.direction = 1;
    }

    if (enemy.currentX + 34 >= enemy.maxX) {
      enemy.currentX = enemy.maxX - 34;
      enemy.direction = -1;
    }

    const enemyBox = {
      x: enemy.currentX,
      y: enemy.y,
      w: 34,
      h: 30
    };

    if (rectCollide(player, enemyBox)) {
      loseLife();
    }
  });
}

function updateSpikes(level) {
  level.spikes.forEach(spike => {
    if (rectCollide(player, spike)) {
      loseLife();
    }
  });
}

function checkGoal(level) {
  if (rectCollide(player, level.goal)) {
    gameRunning = false;
    showProject(currentLevel);
  }
}

function loseLife() {
  restartCurrentLevel();
}

function showProject(index) {
  const project = projects[index];

  projectNumber.textContent = project.number;
  projectTitle.textContent = project.title;
  projectArtist.textContent = project.artist;
  projectText.textContent = project.text;

  projectImage.src = project.image;
  projectImage.alt = `Illustration du projet ${project.title}`;

  projectModal.hidden = false;
}

function showFinalLinks() {
  projectLinksList.innerHTML = "";

  projects.forEach(project => {
    const listItem = document.createElement("li");

    const link = document.createElement("a");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${project.title} — ${project.artist}`;

    const description = document.createElement("p");
    description.textContent = project.text;

    listItem.appendChild(link);
    listItem.appendChild(description);
    projectLinksList.appendChild(listItem);
  });
}

function drawWeapon(x, y, color) {
  ctx.fillStyle = color;

  // Corps du pistolet
  ctx.fillRect(x + 4, y + 10, 22, 8);

  // Canon
  ctx.fillRect(x + 24, y + 11, 9, 5);

  // Poignée
  ctx.fillRect(x + 7, y + 18, 8, 12);

  // Détail du chien
  ctx.fillRect(x + 20, y + 6, 5, 5);

  // Détails sombres
  ctx.fillStyle = "#050507";
  ctx.fillRect(x + 9, y + 20, 4, 4);
  ctx.fillRect(x + 26, y + 12, 5, 2);
  ctx.fillRect(x + 21, y + 7, 3, 3);
}

function drawFlower(x, y, color) {
  ctx.fillStyle = color;

  ctx.fillRect(x + 12, y + 12, 8, 8);
  ctx.fillRect(x + 6, y + 6, 8, 8);
  ctx.fillRect(x + 18, y + 6, 8, 8);
  ctx.fillRect(x + 6, y + 18, 8, 8);
  ctx.fillRect(x + 18, y + 18, 8, 8);

  ctx.fillStyle = "#050507";
  ctx.fillRect(x + 14, y + 14, 5, 5);

  ctx.fillStyle = "#1d7a4a";
  ctx.fillRect(x + 15, y + 26, 4, 8);
}

function drawPixel(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x + 6, y + 6, 20, 20);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x + 10, y + 10, 5, 5);
  ctx.fillRect(x + 19, y + 10, 5, 5);
  ctx.fillRect(x + 10, y + 19, 14, 5);
}

function drawComputer(x, y, color, ghost) {
  ctx.fillStyle = color;
  ctx.fillRect(x + 3, y + 3, 28, 20);
  ctx.fillRect(x + 10, y + 23, 14, 6);

  ctx.fillStyle = ghost ? "#050507" : "#0b0b12";
  ctx.fillRect(x + 7, y + 7, 20, 12);

  ctx.fillStyle = ghost ? "#ff4d4d" : color;
  ctx.fillRect(x + 10, y + 10, 4, 4);
  ctx.fillRect(x + 18, y + 10, 4, 4);

  ctx.fillStyle = ghost ? "#ff4d4d" : "#050507";
  ctx.fillRect(x + 12, y + 16, 10, 2);
}

function drawRobot(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x + 5, y + 4, 24, 20);
  ctx.fillRect(x + 10, y, 14, 6);

  ctx.fillStyle = "#050507";
  ctx.fillRect(x + 10, y + 10, 5, 5);
  ctx.fillRect(x + 19, y + 10, 5, 5);

  ctx.fillStyle = "#050507";
  ctx.fillRect(x + 11, y + 19, 12, 3);

  ctx.fillStyle = color;
  ctx.fillRect(x + 2, y + 12, 3, 8);
  ctx.fillRect(x + 29, y + 12, 3, 8);
}

function drawBaseball(x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x + 17, y + 15, 13, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#050507";
  ctx.fillRect(x + 10, y + 10, 3, 3);
  ctx.fillRect(x + 21, y + 10, 3, 3);
  ctx.fillRect(x + 13, y + 20, 8, 2);

  ctx.strokeStyle = "#050507";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(x + 8, y + 8);
  ctx.quadraticCurveTo(x + 17, y + 15, x + 8, y + 22);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x + 26, y + 8);
  ctx.quadraticCurveTo(x + 17, y + 15, x + 26, y + 22);
  ctx.stroke();
}

function drawEnemy(level, enemy) {
  const colors = themeColors[level.theme];
  const type = projects[currentLevel].enemy;

  if (type === "weapon") {
    drawWeapon(enemy.currentX, enemy.y, colors.accent);
  }

  if (type === "flower") {
    drawFlower(enemy.currentX, enemy.y, colors.accent);
  }

  if (type === "pixel") {
    drawPixel(enemy.currentX, enemy.y, colors.accent);
  }

  if (type === "computer") {
    drawComputer(enemy.currentX, enemy.y, colors.accent, false);
  }

  if (type === "robot") {
    drawRobot(enemy.currentX, enemy.y, colors.accent);
  }

  if (type === "ghostComputer") {
    drawComputer(enemy.currentX, enemy.y, colors.accent, true);
  }

  if (type === "baseball") {
    drawBaseball(enemy.currentX, enemy.y, colors.accent);
  }
}

function drawLevel(level) {
  const colors = themeColors[level.theme];

  ctx.fillStyle = colors.sky;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.06)";

  for (let i = 0; i < canvas.width; i += 60) {
    ctx.fillRect(i, 0, 1, canvas.height);
  }

  level.platforms.forEach(platform => {
    ctx.fillStyle = colors.ground;
    ctx.fillRect(platform.x, platform.y, platform.w, platform.h);

    ctx.fillStyle = colors.accent;
    ctx.fillRect(platform.x, platform.y, platform.w, 4);
  });

  level.spikes.forEach(spike => {
    ctx.fillStyle = colors.accent;

    for (let i = 0; i < spike.w; i += 15) {
      ctx.beginPath();
      ctx.moveTo(spike.x + i, spike.y + spike.h);
      ctx.lineTo(spike.x + i + 7, spike.y);
      ctx.lineTo(spike.x + i + 14, spike.y + spike.h);
      ctx.closePath();
      ctx.fill();
    }
  });

  level.enemies.forEach(enemy => {
    drawEnemy(level, enemy);
  });

  ctx.fillStyle = colors.accent;
  ctx.fillRect(level.goal.x, level.goal.y, level.goal.w, level.goal.h);

  ctx.fillStyle = "#050507";
  ctx.fillRect(level.goal.x + 12, level.goal.y + 20, 16, 30);

  ctx.fillStyle = "#f5f5f5";
  ctx.fillRect(player.x, player.y, player.w, player.h);

  ctx.fillStyle = "#050507";
  ctx.fillRect(player.x + 6, player.y + 10, 5, 5);
  ctx.fillRect(player.x + 17, player.y + 10, 5, 5);

  ctx.fillStyle = colors.accent;
  ctx.fillRect(player.x + 5, player.y + 26, 18, 5);
}

function gameLoop() {
  const level = levels[currentLevel];

  if (gameRunning) {
    updatePlayer(level);
    updateEnemies(level);
    updateSpikes(level);
    checkGoal(level);
  }

  drawLevel(level);
  requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", event => {
  const controlledKeys = [
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    " ",
    "q",
    "d",
    "Q",
    "D"
  ];

  if (controlledKeys.includes(event.key)) {
    event.preventDefault();
  }

  if (
    event.key === "ArrowLeft" ||
    event.key === "q" ||
    event.key === "Q"
  ) {
    keys.left = true;
  }

  if (
    event.key === "ArrowRight" ||
    event.key === "d" ||
    event.key === "D"
  ) {
    keys.right = true;
  }

  if (event.key === "ArrowUp" || event.key === " ") {
    keys.jump = true;
    keys.up = true;
  }
});

document.addEventListener("keyup", event => {
  if (
    event.key === "ArrowLeft" ||
    event.key === "q" ||
    event.key === "Q"
  ) {
    keys.left = false;
  }

  if (
    event.key === "ArrowRight" ||
    event.key === "d" ||
    event.key === "D"
  ) {
    keys.right = false;
  }

  if (event.key === "ArrowUp" || event.key === " ") {
    keys.jump = false;
    keys.up = false;
  }
});

function pressButton(button, action) {
  action(true);
  button.classList.add("is-active");
}

function releaseButton(button, action) {
  action(false);
  button.classList.remove("is-active");
}

function bindTouchButton(button, action) {
  button.addEventListener("touchstart", event => {
    event.preventDefault();
    pressButton(button, action);
  });

  button.addEventListener("touchend", event => {
    event.preventDefault();
    releaseButton(button, action);
  });

  button.addEventListener("touchcancel", () => {
    releaseButton(button, action);
  });

  button.addEventListener("mousedown", event => {
    event.preventDefault();
    pressButton(button, action);
  });

  button.addEventListener("mouseup", () => {
    releaseButton(button, action);
  });

  button.addEventListener("mouseleave", () => {
    releaseButton(button, action);
  });
}

bindTouchButton(leftButton, value => {
  keys.left = value;
});

bindTouchButton(rightButton, value => {
  keys.right = value;
});

bindTouchButton(jumpButton, value => {
  keys.jump = value;
  keys.up = value;
});

nextLevelButton.addEventListener("click", () => {
  projectModal.hidden = true;

  if (currentLevel < levels.length - 1) {
    currentLevel++;
    loadLevel(currentLevel);
  } else {
    showFinalLinks();
    winScreen.hidden = false;
  }
});

restartButton.addEventListener("click", () => {
  restartCurrentLevel();
});

restartGameButton.addEventListener("click", () => {
  winScreen.hidden = true;
  restartGame();
});

restartGameButtonTop.addEventListener("click", () => {
  restartGame();
});

loadLevel(currentLevel);
gameLoop();
