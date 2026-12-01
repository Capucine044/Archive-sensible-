# Documentation technique  
## Le chemin de la réflexion

## Présentation

Le projet est un jeu de plateforme en 2D réalisé avec HTML, CSS et JavaScript.  
Il utilise l’élément HTML `<canvas>` pour afficher le jeu et le personnage.

Le jeu comprend :

- Sept niveaux.
- Un personnage jouable.
- Des plateformes.
- Des ennemis mobiles.
- Des pics.
- Une porte de fin.
- Des fiches de présentation d’œuvres.
- Des commandes clavier et tactiles.
- Une interface responsive.

## Fichiers du projet

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page, du jeu, des boutons et des fenêtres |
| `styles.css` | Design, couleurs, responsive et commandes tactiles |
| `script.js` | Logique du jeu, niveaux, collisions, affichage et interactions |
| `images/` | Dossier contenant les images des œuvres |

## Structure HTML

Le fichier `index.html` contient :

- Un en-tête avec le titre du jeu et les règles.
- Un HUD affichant le niveau actuel.
- Un canvas de jeu de 960 pixels sur 540 pixels.
- Trois boutons tactiles : gauche, saut et droite.
- Deux boutons de redémarrage.
- Une fenêtre de fin de niveau.
- Un écran de victoire final.

## Structure CSS

Le fichier `styles.css` utilise des variables CSS pour définir la palette du jeu :

```css
--black
--dark
--white
--grey
--red
--pink
--mint
--water
--neon-green
--neon-purple
--rose
--focus
```

Le design reprend une direction artistique sombre, pixelisée et monospace, inspirée des jeux rétro.

Le jeu est responsive grâce à :

- `width: min(960px, 100%)`.
- Une largeur de canvas adaptée à l’écran.
- Des media queries pour les petits écrans.
- L’affichage des boutons tactiles sur téléphone et tablette.

Les images des œuvres utilisent :

```css
object-fit: contain;
```

Cela permet d’afficher les images en entier, sans les recadrer ni les déformer.

## Structure JavaScript

Le fichier `script.js` contient plusieurs parties principales.

### Constantes du jeu

```js
const GRAVITY = 0.65;
const MOVE_SPEED = 4.2;
const JUMP_FORCE = -12.5;
```

- `GRAVITY` contrôle la vitesse de chute.
- `MOVE_SPEED` contrôle la vitesse de déplacement.
- `JUMP_FORCE` contrôle la puissance du saut.

### Personnage

Le personnage est représenté par l’objet `player` :

```js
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
```

- `x` et `y` sont sa position.
- `w` et `h` sont sa largeur et sa hauteur.
- `vx` et `vy` sont ses vitesses horizontale et verticale.
- `onGround` indique s’il touche une plateforme.
- `facing` indique sa direction.

### Niveaux

Les niveaux sont stockés dans le tableau `levels`.

Chaque niveau contient :

- Un thème visuel.
- Des plateformes.
- Des ennemis.
- Des pics.
- Une porte de fin.

Exemple :

```js
{
  theme: "corps",
  platforms: [],
  enemies: [],
  spikes: [],
  goal: {}
}
```

### Œuvres

Les œuvres sont stockées dans le tableau `projects`.

Chaque œuvre contient :

- Un numéro.
- Un titre.
- Un artiste.
- Une image.
- Une description.
- Un thème visuel.
- Un type d’ennemi.

Exemple :

```js
{
  number: "Projet 01",
  title: "Rhythm 0",
  artist: "Marina Abramović — 1974",
  image: "images/rhythm0.jpg",
  text: "Description de l’œuvre.",
  theme: "corps",
  enemy: "weapon"
}
```

### Couleurs des niveaux

Les couleurs sont définies dans l’objet `themeColors` :

```js
const themeColors = {
  corps: {
    sky: "#2a0a12",
    ground: "#7a1626",
    accent: "#ff4d6a"
  }
};
```

- `sky` : couleur du fond.
- `ground` : couleur des plateformes.
- `accent` : couleur principale du niveau.

### Collisions

La fonction `rectCollide(a, b)` vérifie si deux rectangles se touchent.

Elle est utilisée pour :

- Les collisions entre le joueur et les plateformes.
- Les collisions entre le joueur et les ennemis.
- Les collisions entre le joueur et les pics.
- La détection de la porte de fin.

### Ennemis

Les ennemis se déplacent entre une position minimale et une position maximale.

```js
enemy.currentX += enemy.speed * enemy.direction;
```

Lorsqu’ils atteignent une limite, ils changent de direction.

Chaque ennemi est dessiné selon le type défini dans l’œuvre du niveau :

- `weapon` : pistolet.
- `flower` : fleur.
- `tree` : arbre.
- `computer` : ordinateur.
- `robot` : tête de robot.
- `ghostComputer` : ordinateur hanté.
- `baseball` : balle de baseball.

### Commandes clavier

Les événements `keydown` et `keyup` permettent de détecter les touches pressées et relâchées.

Touches utilisées :

- `←` ou `Q` : aller à gauche.
- `→` ou `D` : aller à droite.
- `↑` ou `Espace` : sauter.

### Commandes tactiles

Les boutons tactiles utilisent plusieurs événements :

- `touchstart`
- `touchend`
- `touchcancel`
- `mousedown`
- `mouseup`
- `mouseleave`

Cela permet de jouer aussi bien sur téléphone, tablette et ordinateur.

### Redémarrage

- `restartCurrentLevel()` relance le niveau courant.
- `restartGame()` renvoie au niveau 1.
- `loseLife()` relance le niveau courant lorsqu’un obstacle est touché.

## Images

Les images doivent être placées dans un dossier nommé `images`.

Les noms attendus sont :

```text
images/rhythm0.jpg
images/ever-is-over-all.jpg
images/pixel-forest.jpg
images/madotsuki.jpg
images/cyborg.jpg
images/pulse.jpg
images/off.jpg
```

Si une image utilise une autre extension, par exemple `.png`, il faut modifier le chemin dans `script.js`.
