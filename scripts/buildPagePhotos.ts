/**
 * Writes src/data/pagePhotos.json: the real, credited photos behind each page's illustrated cover and card.
 * Run after adding a page or photo: npx -y vite-node@6.0.0 scripts/buildPagePhotos.ts
 * tests/realPhotos.test.ts fails while the file is out of date.
 */
import fs from 'node:fs';
import { pagePhotos } from './lib/pagePhotos';

const data = pagePhotos();
fs.writeFileSync('src/data/pagePhotos.json', `${JSON.stringify(data)}\n`);
console.log(`${Object.keys(data.pages).length} pages, ${Object.keys(data.photos).length} photos`);
