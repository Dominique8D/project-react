# Combining React and Phaser for more interactivity and screen space

## The goal

The implementation needed to solve two problems: **provide extra screen space** without covering the game canvas, and **let React respond to game status** through existing events. A shared layout with flexible side panels makes that space reusable across games without rebuilding the interface for each one.

## The reusable layout

A shared layout component can accept props for the title, canvas, and optional React content on both sides. The canvas can be passed as `children`, while `startContent` and `endContent` fill the left and right side panels:

```tsx
<GameLayout
  title="Game title"
  startContent={<GameStatus />}
  endContent={<GameControls />}
>
  <GameCanvas />
</GameLayout>
```

The component renders a **shared app bar**, a **centered canvas section**, and two **semantic `<aside>` elements**:

```text
+---------------------------------------------------------------+
|                            APP BAR                            |
+-------------------+-------------------------+-------------------+
| REACT             | PHASER/CANVAS           | REACT (OPTIONAL)  |
|                   |                         |                   |
| startContent      | The game is rendered    | endContent        |
| React component   | here                    | React component   |
+-------------------+-------------------------+-------------------+
```

**CSS Modules** control the layout, so the application does not need a component library or repeated inline panel markup.

This is the reusable boundary: the layout owns placement and structure, while each game supplies its own React content. A new page can use the same shell without redesigning its surrounding interface.

## Connecting React and the game

React and the game can use a **shared EventBus** for communication:

```text
+------------------+     SCORE_UPDATED     +-------------------+
|      Game        | --------------------> |  React component  |
|                  |                       |  updates UI       |
|                  | <-------------------- |                   |
+------------------+     GAME_PAUSE        +-------------------+
```

The game **sends status** to React, while React **sends an action back** to the game. The example below shows both directions:

```tsx
// REACT COMPONENT: listen for status and send actions to the Phaser scene
const [score, setScore] = useState(0);

useEffect(() => {
  const handleScoreUpdated = (nextScore: number) => {
    setScore(nextScore);
  };

  EventBus.on('SCORE_UPDATED', handleScoreUpdated);

  return () => {
    EventBus.off('SCORE_UPDATED', handleScoreUpdated);
  };
}, []);

const pauseGame = () => {
  EventBus.emit('GAME_PAUSE');
};

return (
  <section>
    <strong>Score: {score}</strong>
    <button type='button' onClick={pauseGame}>
      Pause game
    </button>
  </section>
);
```

```tsx
// PHASER SCENE: send status to React and receive actions from the React component
const handlePause = () => {
  // Pause the game.
};

EventBus.on('GAME_PAUSE', handlePause);
EventBus.emit('SCORE_UPDATED', 120);
```

In this pattern, **the game owns the game state**. `SCORE_UPDATED` sends a new score to React, and React only displays it. `GAME_PAUSE` sends a user action from React to the game, and the game pauses itself.

The cleanup with `off` removes **the same callback** when the component unmounts. Without that cleanup, a late event could update a component that is no longer visible.

The layout also provides a clear integration path for page controls: add content to the right panel through `endContent`, and have that content subscribe to the relevant EventBus events. The game remains responsible for its scenes and the React page remains responsible for its surrounding interface.

## How to use it

To add a reusable panel:

1. Create a **React component** to use as content in `startContent` or `endContent`.
2. Pass it through **`startContent`** or **`endContent`** to `GameLayout`.
3. Place the game canvas or canvas wrapper in **`children`**.
4. Subscribe only to **events the component needs**.
5. Remove every **EventBus listener** in the component cleanup.

Using an optional `endContent` prop demonstrates the design in a concrete form: flexible React content uses the extra space without changing the shared layout component.

## What this design provides

The useful design is not a game-specific side panel component; it is a **small React layout contract** with well-defined slots. `startContent` and `endContent` describe where React content belongs, while EventBus listeners describe how that content receives game state.

That separation lets React provide controls and information, gives the game canvas a stable place in the interface, and keeps future webgames able to reuse the same shell.
