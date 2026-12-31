# Changelog

Toutes les modifications notables de `@bonsai-hub/design-system` sont listées ici.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), la version suit [SemVer](https://semver.org/lang/fr/).

## [Non publié]

## [0.1.0]

Première version : squelette de la bibliothèque.

### Ajouté

- Thème clair, sombre et système, avec trois palettes (bleu, vert, violet) : `BhThemeService`, `provideBonsaiTheme()`.
- Traductions français (par défaut) et anglais : `provideBonsaiI18n()`.
- Composants : `bh-empty-state`, `bh-kpi-card`, `bh-bar-chart`, `bh-line-chart`, `bh-pie-chart`, `bh-hbar-chart`, `bh-calendar`.
- Service `BhToastService` (notifications ng-zorro thémées).
- Surcharges des composants ng-zorro sur les tokens `--bh-*`.
- Feuilles de style exportées : `@bonsai-hub/design-system/styles/tokens.css` et `.../styles/overrides.css`.
