import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { head, header, footer, prefsDialog, donateDialog, langDialog } from './layout.mjs';
import { homeBody } from './home.mjs';
import { programmesPage, impactPage } from './pages-core.mjs';
import { agirPage, aProposPage, informationsPage } from './pages-more.mjs';
import { ressourcesPage, paysPage, contactPage } from './pages-extra.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, 'site');
mkdirSync(outDir, { recursive: true });

const pages = [
  {
    file: 'index.html', slug: 'home', body: homeBody(),
    title: 'PanAfricare — Bâtir l’avenir avec les communautés africaines',
    description: 'PanAfricare accompagne les communautés africaines depuis plus de 50 ans : santé, nutrition, agriculture, eau, autonomisation des femmes et des jeunes. Découvrez notre approche et agissez avec nous.',
    image: 'assets/img/og-panafricare.jpg'
  },
  {
    file: 'programmes.html', slug: 'programmes', ...programmesPage(),
    title: 'Nos programmes — Santé, nutrition, agriculture, eau, femmes et jeunes',
    description: 'Six programmes intégrés pour renforcer la santé, la nutrition, la sécurité alimentaire, l’eau et l’autonomisation des femmes et des jeunes en Afrique.'
  },
  {
    file: 'impact.html', slug: 'impact', ...impactPage(),
    title: 'Impact & transparence — Notre promesse de redevabilité',
    description: 'Découvrez l’héritage africain de PanAfricare et notre approche de la mesure et de la redevabilité. Tableau de bord d’impact avec données de démonstration.'
  },
  {
    file: 'agir.html', slug: 'agir', ...agirPage()
  },
  {
    file: 'a-propos.html', slug: 'a-propos', ...aProposPage()
  },
  {
    file: 'informations.html', slug: 'informations', ...informationsPage()
  },
  { file: 'ressources.html', slug: 'ressources', ...ressourcesPage() },
  { file: 'pays.html', slug: 'pays', ...paysPage() },
  { file: 'contact.html', slug: 'contact', ...contactPage() }
];

let total = 0;
for (const p of pages) {
  const html = [
    head({ title: p.title, description: p.description, page: p.slug, image: p.image }),
    header(p.file),
    p.body,
    footer(),
    prefsDialog(),
    donateDialog(),
    langDialog(),
    '</body>',
    '</html>',
    ''
  ].join('\n');
  writeFileSync(join(outDir, p.file), html, 'utf8');
  total += html.length;
  console.log(p.file.padEnd(20), html.length.toString().padStart(7), 'caractères');
}
console.log('Total :', total, 'caractères dans', pages.length, 'pages.');
