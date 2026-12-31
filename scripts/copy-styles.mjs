// Copie les feuilles de style de la lib dans le paquet publié et déclare leurs exports.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const dist = 'dist/design-system';
const styles = [
  { from: 'projects/design-system/src/lib/tokens/tokens.css', name: 'tokens.css' },
  { from: 'projects/design-system/src/lib/styles/overrides.css', name: 'overrides.css' },
];

mkdirSync(`${dist}/styles`, { recursive: true });
const pkgPath = `${dist}/package.json`;
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
for (const { from, name } of styles) {
  copyFileSync(from, `${dist}/styles/${name}`);
  pkg.exports[`./styles/${name}`] = `./styles/${name}`;
}
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
console.log('styles copiés :', styles.map((s) => s.name).join(', '));
