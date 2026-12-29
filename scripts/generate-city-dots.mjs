// Draws the home page hero: İstanbul as a dot grid made only of coordinates published on
// data.ibb.gov.tr. Run `npm run generate:city-dots` to refresh public/images/city/*.svg.
import {mkdir, writeFile} from 'node:fs/promises';
import {IstanbulAPI} from 'istanbul-open-data-js';

const OUTPUT_DIR = new URL('../public/images/city/', import.meta.url);
const BOUNDS = {west: 28.55, east: 29.42, south: 40.8, north: 41.24};
const WIDTH = 1200;
const STEP = 8;

const SCALE_X = WIDTH / (BOUNDS.east - BOUNDS.west);
const SCALE_Y = SCALE_X / Math.cos((41.02 * Math.PI) / 180);
const HEIGHT = Math.round(((BOUNDS.north - BOUNDS.south) * SCALE_Y) / STEP) * STEP;

// File name -> CKAN Datastore resource. The first four can be highlighted on the home page.
const HIGHLIGHTED = {
    'ispark-otoparklar': 'f4f56e58-5210-4f17-b852-effe356a890c',
    'ibb-wifi': '5d0a0b1e-9e56-4038-b966-7d3e7b46f882',
    'itfaiye-istasyonlari': 'c611b9a1-8a1a-44a9-816b-eb6dfcd37c42',
    'halk-ekmek-bufeleri': 'c94de59a-6f4e-4cf3-90d2-2aeb33b2489f',
};
const BACKGROUND_ONLY = {
    istanbulkart: 'f4a205d7-39fd-4900-b7e7-d4a11c0b076d',
    akaryakit: '5625860c-d79a-446f-898e-2aa2b9099bc8',
    saglik: 'f2154883-68e3-41dc-b2be-a6c2eb721c9e',
    hizmet: 'dc2a3d95-d65d-404e-a5d9-24df34cb8d2d',
};

const api = new IstanbulAPI({timeoutMs: 60_000, retry: {retries: 2}});

const readPosition = (record) => {
    const pair = typeof record.Koordinat === 'string' ? record.Koordinat.split(',') : null;
    const lat = Number(pair?.[0] ?? record.LATITUDE ?? record.latitude ?? record.Latitude ?? record.ENLEM);
    const lng = Number(pair?.[1] ?? record.LONGITUDE ?? record.longitude ?? record.Longitude ?? record.BOYLAM);
    const inside = lat > BOUNDS.south && lat < BOUNDS.north && lng > BOUNDS.west && lng < BOUNDS.east;
    return inside ? {lat, lng} : null;
};

const countByCell = (positions) => {
    const cells = new Map();
    for (const {lat, lng} of positions) {
        const column = Math.floor(((lng - BOUNDS.west) * SCALE_X) / STEP);
        const row = Math.floor(((BOUNDS.north - lat) * SCALE_Y) / STEP);
        const key = `${column},${row}`;
        cells.set(key, (cells.get(key) ?? 0) + 1);
    }
    return cells;
};

// Round-capped zero-length strokes keep thousands of dots in a few short paths.
const renderSvg = (cells, sizes) => {
    const paths = sizes.map(({min, max, width}) => {
        const commands = [...cells]
            .filter(([, count]) => count >= min && count <= max)
            .map(([key]) => key.split(',').map((index) => Number(index) * STEP + STEP / 2))
            .sort((a, b) => a[1] - b[1] || a[0] - b[0])
            .map(([x, y]) => `M${x} ${y}h0`)
            .join('');
        return commands && `<path stroke-width="${width}" d="${commands}"/>`;
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" fill="none" stroke="#000" stroke-linecap="round">${paths.join('')}</svg>\n`;
};

const loadPositions = async ([name, resourceId]) => {
    const page = await api.ckan.searchDatastore(resourceId, {limit: 30_000});
    const positions = page.records.map(readPosition).filter(Boolean);
    if (positions.length === 0) {
        throw new Error(`${name}: no usable coordinates, keeping the existing files`);
    }
    return [name, positions];
};

const datasets = new Map(
    await Promise.all(Object.entries({...HIGHLIGHTED, ...BACKGROUND_ONLY}).map(loadPositions)),
);

await mkdir(OUTPUT_DIR, {recursive: true});
await writeFile(
    new URL('all.svg', OUTPUT_DIR),
    renderSvg(countByCell([...datasets.values()].flat()), [
        {min: 1, max: 2, width: 3},
        {min: 3, max: 9, width: 4.4},
        {min: 10, max: Infinity, width: 6},
    ]),
);
await Promise.all(
    Object.keys(HIGHLIGHTED).map((name) =>
        writeFile(
            new URL(`${name}.svg`, OUTPUT_DIR),
            renderSvg(countByCell(datasets.get(name)), [{min: 1, max: Infinity, width: 9}]),
        ),
    ),
);

for (const [name, positions] of datasets) {
    console.log(`${name}: ${positions.length}`);
}
console.log(`viewBox 0 0 ${WIDTH} ${HEIGHT}`);
