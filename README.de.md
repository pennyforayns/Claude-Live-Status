# Claude Live Status

Ein Seitenpanel für Claude Code: Es zeigt, wer gerade arbeitet, woran und wie lange noch. Auf Deutsch und Englisch. [English manual](README.md)

![Das Panel mit einem Agenten und mit einem ganzen Team bei der Arbeit](images/live-status.de.png)

*Beispieldaten, vom Original. Ein Plugin aus der Community, nicht von Anthropic.*

Das ist eine Kopie von [Claude Live Status](https://github.com/kromminga15-prog/Claude-Live-Status) von Cyberbot ohne die Bildkarte: Im Hintergrund läuft kein Skript, und deine Ordner werden nicht nach Bildern durchsucht. Das Bild oben zeigt die Karte noch.

## Installieren

In Claude Code:

```
/plugin install live-status --marketplace pennyforayns/Claude-Live-Status
```

Im Terminal:

```
claude plugin install live-status --marketplace pennyforayns/Claude-Live-Status
```

In der Desktop-App: **+** neben dem Eingabefeld → **Plugins** → **Add marketplace** → `pennyforayns/Claude-Live-Status` → **Add plugin**.

## Neu in 1.12.0

- Die Bildkarte ist weg und mit ihr das Skript, das im Hintergrund nach Bildern gesucht hat.

Alle Änderungen: [CHANGELOG](CHANGELOG.md#deutsch).

Zum Aktualisieren beide Befehle ausführen, danach Claude Code neu starten:

```
claude plugin marketplace update claude-live-status
claude plugin update live-status@claude-live-status
```

## Was das Panel zeigt

- **Nutzungslimit:** 5 Stunden und Woche, wann sie neu starten und ob sie bei deinem Tempo reichen.
- **Agenten:** für jedes Fach eine animierte Figur, was sie gerade tut, wie lange schon und ungefähr wie lange noch.
- **Schritte** der Aufgabe: geschafft, in Arbeit und noch offen.
- **Vorschläge**, die den Agenten unterwegs kamen. Was du auswählst, kommt ins Eingabefeld; abschicken musst du es selbst.
- **Fahrplan** für das ganze Projekt mit den Stunden, die noch kommen. Wartet eine Phase auf deine Abnahme, erscheint eine Karte mit Knopf.

Ein kurzer Ton erklingt, wenn Claude fertig ist oder dich braucht. Die Glocke neben „Agenten“ schaltet ihn aus.

## Selbst sortieren

Die zwei kleinen Pfeile rechts oben an jeder Karte schieben sie nach oben oder unten. Die Reihenfolge gilt für alle Sitzungen.

| Befehl | Was er tut |
|---|---|
| `/live-status` | blendet das Panel ein oder aus; auch `/reload-plugins` holt es zurück |
| `/live-status de`, `en`, `auto` | stellt die Sprache ein |
| `/live-status reset` | stellt die ursprüngliche Reihenfolge wieder her |

## Dein Fahrplan

Leg eine Datei `docs/roadmap.json` in dein Projekt, das Beispiel steht in der [englischen Anleitung](README.md#your-road-map). Auf Deutsch geht auch `Docs/fahrplan.json` mit `ziel`, `phasen`, `stand` (`fertig`, `abnahme`, `läuft`, `offen`), `stunden` und `schritte`. Ohne Datei fehlt die Karte.

## Gut zu wissen

- Es läuft in der **Desktop-App unter Windows und auf dem Mac**, beide werden voll unterstützt. Anderswo kann das Panel anders aussehen; Terminal und andere Oberflächen zeigen denselben Inhalt als Text, ohne die Pfeile für die Reihenfolge.
- **Agenten werden um Auskunft gebeten.** Das Plugin hängt an jeden Auftrag eines Unteragenten eine kurze Notiz mit der Bitte um eine Fortschrittszeile und mögliche Vorschläge. Daher kommen die Prozente, und das kostet je Agent ein paar zusätzliche Tokens.
- Die Restzeit ist eine Schätzung.

## Was noch dabei ist

- **Clawd über dem Eingabefeld**, übernommen aus [busy-clawd 1.3.3](https://github.com/samyin999/busy-clawd) von samyin999.

Hast du busy-clawd schon installiert, schalte es aus, sonst ist Clawd doppelt da.

Den Dateibaum, der bis Version 1.8.0 dabei war, gibt es hier nicht mehr. Wer ihn möchte, installiert [filetree](https://github.com/data-goblin/claude-code-filetree) von Kurt Buhler.

## Lizenz

MIT, siehe [LICENSE](LICENSE). Auch Clawd und eine Hilfsfunktion aus filetree (`hooks/system.ts`) stehen unter der MIT-Lizenz, siehe [licenses](licenses). Die Töne sind aus „100 CC0 SFX“ von rubberduck geschnitten (OpenGameArt, CC0).
