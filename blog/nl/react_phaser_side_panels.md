# React en Phaser combineren voor meer interactiviteit en schermruimte

## Het doel

De uitwerking moest twee problemen oplossen: **extra schermruimte bieden** zonder het spelcanvas te bedekken, en **React laten reageren op gamestatus** via bestaande events. Een gedeelde layout met flexibele zijpanelen maakt die extra ruimte bruikbaar voor meerdere games zonder dat dezelfde interface telkens opnieuw hoeft te worden gebouwd.

## De herbruikbare layout

Een gedeelde layoutcomponent kan props gebruiken voor de titel, het canvas en optionele React-content aan beide kanten. Het canvas komt bijvoorbeeld als `children` binnen, terwijl `startContent` en `endContent` de linkse en rechtse zijpanelen vullen:

```tsx
<GameLayout
  title="Game title"
  startContent={<GameStatus />}
  endContent={<GameControls />}
>
  <GameCanvas />
</GameLayout>
```

De component rendert een **gedeelde appbalk**, een **gecentreerde canvassectie** en twee **semantische `<aside>`-elementen**:

```text
+---------------------------------------------------------------+
|                            APPBALK                            |
+-------------------+-------------------------+-------------------+
| REACT             | PHASER/CANVAS           | REACT (OPTIONEEL) |
|                   |                         |                   |
| startContent      | Het spel wordt hier     | endContent        |
| React-component   | weergegeven             | React-component   |
+-------------------+-------------------------+-------------------+
```

**CSS Modules** bepalen de layout, zodat de applicatie geen componentbibliotheek of herhaalde inline-panelopmaak nodig heeft.

Dit is de herbruikbare grens: de layout beheert plaatsing en structuur, terwijl elke game de eigen React-content aanlevert. Een nieuwe pagina kan dezelfde shell gebruiken zonder de omliggende interface opnieuw te ontwerpen.

## React en het spel verbinden

React en het spel kunnen een **gedeelde EventBus** gebruiken voor hun communicatie:

```text
+------------------+     SCORE_UPDATED     +-------------------+
|      Spel        | --------------------> |  React-component  |
|                  |                       |  update status    |
|                  | <-------------------- |                   |
+------------------+     GAME_PAUSE        +-------------------+
```

Het spel **verstuurt status** naar React, terwijl React **een opdracht terugstuurt** naar het spel. Onderstaand voorbeeld laat beide richtingen zien:

```tsx
// REACT-COMPONENT: luister naar status en stuur acties naar de Phaser-scène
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
      Pauzeer spel
    </button>
  </section>
);
```

```tsx
// PHASER-SCÈNE: stuur status naar React en ontvang acties van de React-component
const handlePause = () => {
  // Pauzeer de game.
};

EventBus.on('GAME_PAUSE', handlePause);
EventBus.emit('SCORE_UPDATED', 120);
```

In dit patroon **bezit het spel de gamestatus**. `SCORE_UPDATED` brengt een nieuwe score naar React, waarna React die alleen toont. `GAME_PAUSE` brengt een gebruikersactie van React naar het spel, waarna het spel zelf pauzeert.

De cleanup met `off` verwijdert **dezelfde callback** wanneer de component unmount. Zonder die cleanup kan een laat binnenkomend event een component bijwerken die niet meer zichtbaar is.

De layout biedt ook een duidelijk integratiepad voor paginacontroles: voeg content toe aan het rechterpaneel via `endContent` en laat die content luisteren naar relevante EventBus-events. Het spel blijft verantwoordelijk voor de scenes en de React-pagina voor de omliggende interface.

## Zo gebruik je het

Om een herbruikbaar paneel toe te voegen:

1. Maak een **React-component** die wordt gebruikt als content in `startContent` of `endContent`.
2. Geef deze door via **`startContent`** of **`endContent`** aan `GameLayout`.
3. Plaats het spelcanvas of een canvas-wrapper in **`children`**.
4. Abonneer alleen op **events die de component nodig heeft**.
5. Verwijder elke **EventBus-listener** tijdens de cleanup van de component.

Het gebruik van een optionele `endContent`-prop laat het ontwerp in een concrete vorm zien: flexibele React-content gebruikt extra ruimte zonder de gedeelde layoutcomponent te wijzigen.

## Wat dit ontwerp oplevert

Het bruikbare ontwerp is geen spel-specifieke zijpanelencomponent; het is een **klein React-layoutcontract** met duidelijk omschreven slots. `startContent` en `endContent` beschrijven waar React-content hoort, terwijl EventBus-listeners beschrijven hoe die content gamestatus ontvangt.

Die scheiding laat React controles en informatie leveren, geeft het spelcanvas een vaste plaats in de interface en maakt het mogelijk voor toekomstige webgames om dezelfde shell te hergebruiken.
