# lib-design-system

Design system de l'écosystème bonsai : composants, thèmes clair et sombre, palettes de couleur, traductions (français par défaut, anglais).

Basé sur ng-zorro-antd et Angular 22. Décision : ADR 0021 du dépôt `docs`.

## Statut

Squelette en cours de création. Aucune version publiée.

## Utilisation

```bash
npm install @bonsai-hub/design-system
```

Pré-requis : Angular 22, `ng-zorro-antd` 22, `@ngx-translate/core` 18.

```ts
import { provideBonsaiTheme, provideBonsaiI18n } from '@bonsai-hub/design-system';

export const appConfig = {
  providers: [provideBonsaiTheme(), provideBonsaiI18n('fr')],
};
```

Dans la feuille de style globale, importer les tokens et les surcharges :

```css
@import '@bonsai-hub/design-system/styles/tokens.css';
@import '@bonsai-hub/design-system/styles/overrides.css';
```

## Développement

| Commande               | Rôle                                          |
| ---------------------- | --------------------------------------------- |
| `npm start`            | Lance la showcase sur http://localhost:4200   |
| `npm run build:lib`    | Construit le paquet dans `dist/design-system` |
| `npm test`             | Tests unitaires (vitest)                      |
| `npm run lint`         | Lint (eslint)                                 |
| `npm run format:check` | Vérifie le formatage (prettier)               |
| `npm run deps:check`   | Vérifie les dépendances (dependency-cruiser)  |

Node 22 (voir `.nvmrc`).

## Publication

Les versions suivent SemVer. Le CHANGELOG (`CHANGELOG.md`) doit contenir une section pour chaque version publiée.

1. Branche `release/x.y.z` depuis `develop`, avec `version` mise à jour dans `projects/design-system/package.json` et la section du CHANGELOG.
2. PR vers `main`, fusionnée en merge commit.
3. Le workflow `ci-main` crée le tag `vx.y.z` et la release GitHub.
4. La publication npm part du même workflow (job `publish`), lorsque la variable de dépôt `NPM_PUBLISH` vaut `true`.

Une version publiée ne se modifie jamais : on publie une nouvelle version.
