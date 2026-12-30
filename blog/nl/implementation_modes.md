# Custom agents bouwen voor GitHub Copilot en OpenCode met regie voor de gebruiker

## Waarom implementatiemodi?

AI-agenten kunnen **repetitief programmeerwerk** overnemen, maar soms is het doel juist om een nieuwe technologie te begrijpen door de code **zelf te schrijven**. Met één vaste werkwijze is het lastig om tussen die doelen te kiezen. De agent `implementation-modes` maakt die keuze expliciet: zet AI meer aan het werk als dat helpt, of houd de gebruiker actief betrokken wanneer **leren vooropstaat**.

De modi bepalen niet hoeveel iemand zou moeten leren. Ze laten de gebruiker voor elke taak de **balans tussen AI en eigen werk** kiezen en die later aanpassen.

## Hoe deze modi bijdragen aan dit doel

Elke modus biedt een andere balans tussen uitvoering door de agent en deelname van de gebruiker:

- 🔵 **Handle it** past bij routinetaken waarbij onderzoek, implementatie en relevante controles kunnen worden uitbesteed.
- 🟣 **Collaborate** verdeelt het werk: de agent voert duidelijke, afgebakende taken uit en vraagt input bij belangrijke ontwerpkeuzes of wijzigingen in de scope.
- 🟢 **Guide me** laat de implementatie bij de gebruiker. De agent onderzoekt de relevante code en geeft een **uitvoerbare, projectspecifieke aanpak** zonder projectbestanden te wijzigen.

Zo kan dezelfde agent worden gebruikt voor verschillende **leer- en opleverdoelen**, in plaats van aparte agenten voor elke situatie te onderhouden.

## Hoe de modi werken

De modi zijn instructies in het agentprofiel, geen afzonderlijke machtigingen voor tools:

- 🔵 **Handle it:** onderzoek de taak, voer die uit, doe relevante controles en rapporteer het resultaat. Vraag om input als vereisten wezenlijk onduidelijk zijn, een keuze grote gevolgen heeft voor de gebruikerservaring of architectuur, of een actie expliciete goedkeuring vereist.
- 🟣 **Collaborate:** voer duidelijke, afgebakende wijzigingen uit en controleer ze. Pauzeer voor belangrijke ontwerpkeuzes, uitbreiding van de scope of gevolgenrijke acties. Rond routinematig werk wel af in plaats van alleen aanwijzingen te geven.
- 🟢 **Guide me:** onderzoek de relevante code en maak een geordend plan met concrete aanwijzingen en controles. Wijzig geen bestanden en voer geen commando's uit die de projectstatus veranderen. Als de gebruiker vraagt een stap uit te voeren, wissel dan voor dat onderdeel van modus.

Voor elke modus gelden de projectregels. Verduidelijk vereisten die de juistheid wezenlijk beïnvloeden. Maak geen commits, push, deploy of publicatie en voer geen destructieve acties uit zonder expliciete goedkeuring.

## Hoe de agent voor Copilot en OpenCode is gemaakt

Het gedrag staat als gewone instructies in twee agentprofielen, één per platform:

1. `.github/agents/implementation-modes.agent.md` definieert de custom agent voor GitHub Copilot.
2. `.opencode/agents/implementation-modes.md` definieert de primaire agent voor OpenCode.
3. `AGENTS.md` is de bron voor de projectbrede aanbeveling: **Collaborate** wordt voorgesteld, maar nooit automatisch gekozen. Als die aanbeveling verandert, pas je die daar aan. Beide agentprofielen geven ook aan dat de gebruiker een modus moet kiezen als een opdracht die niet noemt, en stellen Collaborate voor.

De profielen beschrijven dezelfde drie modi en grenzen, met de bestandslocatie en metadata van elk platform. Door de instructies gelijk te houden, werkt de agent voorspelbaar in beide tools. De README legt uit hoe de agent wordt geselecteerd en verwijst voor de standaardaanbeveling naar `AGENTS.md`; deze post is met gelokaliseerde titels aan de bloglijst toegevoegd.

## De agent gebruiken

Selecteer `implementation-modes` in de agentkiezer van Copilot Chat. Start in OpenCode het project met `npm run opencode` en selecteer daarna de agent met `/agents`. Noem de modus in de opdracht:

```text
Handle it: Voeg de gevraagde validatie toe en voer de relevante tests uit.
Collaborate: Voeg een instellingenoptie toe; vraag me eerst naar het gedrag.
Guide me: Laat zien hoe deze component status beheert en help me een wijziging te maken.
```

Als je geen modus noemt, vraagt de agent welke je wilt gebruiken en stelt 🟣 **Collaborate** voor. Na een keuze bevestigt de agent die bijvoorbeeld met `🟣 Collaborate selected`. De markeringen 🔵, 🟣 en 🟢 maken de modi herkenbaar omdat chatprogramma's gekleurde tekst niet altijd ondersteunen. Je kunt een andere modus kiezen of voor één stap wisselen.

## Een praktisch startpunt

- 🟢 Kies **Guide me** wanneer zelf implementeren het belangrijkst is om te leren.
- 🟣 Kies **Collaborate** wanneer je belangrijke keuzes samen wilt maken. Dit is de **aanbevolen modus** als je nog geen voorkeur hebt.
- 🔵 Kies **Handle it** wanneer routinetaken uitbesteden beter past.

De aanbeveling is alleen een beginpunt; **de keuze blijft bij de gebruiker** en kan per taak veranderen.
