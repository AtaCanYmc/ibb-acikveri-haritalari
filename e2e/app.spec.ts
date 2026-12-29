import {expect, test, type Locator, type Page} from '@playwright/test';

/** Two İSPARK rows in the shape of the İBB CKAN Datastore. */
const mockParkings = [
    {
        _id: 1,
        PARK_NAME: 'Karaköy Katlı Otoparkı',
        LOCATION_NAME: 'Beyoğlu Karaköy',
        PARK_TYPE_DESC: 'KAPALI OTOPARK',
        CAPACITY_OF_PARK: 120,
        WORKING_TIME: '24 Saat',
        COUNTY_NAME: 'Beyoğlu',
        LATITUDE: 41.0226,
        LONGITUDE: 28.976,
    },
    {
        _id: 2,
        PARK_NAME: 'Kadıköy Meydan Otoparkı',
        LOCATION_NAME: 'Kadıköy İskele',
        PARK_TYPE_DESC: 'AÇIK OTOPARK',
        CAPACITY_OF_PARK: 80,
        WORKING_TIME: '08:00-19:00',
        COUNTY_NAME: 'Kadıköy',
        LATITUDE: 40.9903,
        LONGITUDE: 29.0205,
    },
];

const DATASTORE_URL = '**/api/3/action/datastore_search**';

/** The SDK talks to the portal over JSONP in browsers, so the mock answers with a script. */
const mockDatastore = (page: Page) => page.route(DATASTORE_URL, async (route) => {
    const callback = new URL(route.request().url()).searchParams.get('callback');
    const payload = JSON.stringify({success: true, result: {total: mockParkings.length, records: mockParkings}});
    await route.fulfill({
        status: 200,
        contentType: callback ? 'application/javascript' : 'application/json',
        body: callback ? `${callback}(${payload});` : payload,
    });
});

test.describe('İstanbul Açık Veri Haritaları E2E', () => {
    test('renders home catalog and navigates to a map with live filtered counts and URL state', async ({page}) => {
        await mockDatastore(page);

        await page.goto('/');
        await expect(page.getByRole('heading', {level: 1})).toBeVisible();

        // Navigate directly with URL query params to verify URL-shareable filter state
        await page.goto('/?map=ispark-otoparklar&q=Karak%C3%B6y&heat=1');

        const sidebar = page.getByRole('complementary', {name: 'Harita kontrol paneli'});
        const statusRegion = sidebar.getByRole('status');
        await expect(statusRegion).toContainText('1 / 2 lokasyon');
        await expect(sidebar.getByText('Karaköy Katlı Otoparkı')).toBeVisible();
        await expect(sidebar.getByText('İBB Açık Veri Lisansı')).toBeVisible();

        // Clearing search updates URL and restores both car parks
        const searchInput = sidebar.getByRole('searchbox');
        await searchInput.fill('');
        await expect(statusRegion).toContainText('2 lokasyon bulundu');
        await expect(page).not.toHaveURL(/[?&]q=/);
    });

    test('supports keyboard navigation and accessible landmarks in map sidebar', async ({page}) => {
        await mockDatastore(page);

        await page.goto('/?map=ispark-otoparklar');
        const sidebar = page.getByRole('complementary', {name: 'Harita kontrol paneli'});
        await expect(sidebar).toBeVisible();
        const listbox = sidebar.getByRole('listbox');
        await expect(listbox).toBeVisible();

        const firstOption = listbox.getByRole('option').first();
        await firstOption.focus();
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');
        await expect(listbox.getByRole('option').nth(1)).toHaveAttribute('aria-selected', 'true');
    });
});

test.describe('Home page', () => {
    test('filters layers by search and category and opens one in the app', async ({page}) => {
        await mockDatastore(page);
        await page.goto('/');
        await expect(page.getByRole('heading', {level: 1})).toHaveText('İstanbul’un açık verisi, haritada.');

        const layers = page.getByRole('region', {name: 'Katmanlar'});
        await page.getByRole('searchbox', {name: 'Katmanlarda ara'}).fill('zzz');
        await expect(layers).toContainText('ile eşleşen katman yok');
        await layers.getByRole('button', {name: 'Tüm katmanları göster'}).click();

        await layers.getByRole('button', {name: /^Ulaşım/}).click();
        await expect(layers.getByRole('heading', {level: 3})).toHaveText(['Ulaşım']);
        const link = layers.getByRole('link', {name: /^İSPARK Otoparkları İstanbul/});
        await expect(link).toHaveAttribute('href', '?map=ispark-otoparklar');
        await link.click();
        await expect(page).toHaveURL(/map=ispark-otoparklar/);
        await expect(page.getByRole('complementary', {name: 'Harita kontrol paneli'})).toBeVisible();
    });

    test('does not scroll sideways on a phone', async ({page}) => {
        await page.setViewportSize({width: 360, height: 780});
        await page.goto('/');
        await expect(page.getByRole('heading', {level: 1})).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    });
});

test.describe('Map workspace states', () => {
    test('shows a map-level error with retry when the dataset cannot be loaded', async ({page}) => {
        await page.route(DATASTORE_URL, (route) => route.fulfill({status: 503, body: 'unavailable'}));

        await page.goto('/?map=ispark-otoparklar');
        const mapError = page.getByRole('main').getByRole('alert').filter({hasText: 'Harita verileri yüklenemedi'});
        await expect(mapError).toBeVisible({timeout: 30_000});
        await expect(mapError.getByRole('button', {name: 'Tekrar dene'})).toBeVisible();
    });

    test('renders labelled markers and a grouped map control stack', async ({page}) => {
        await mockDatastore(page);

        await page.goto('/?map=ispark-otoparklar');
        const controls = page.getByRole('group', {name: 'Harita kontrolleri'});
        await expect(controls.getByRole('button', {name: 'Yakınlaştır'})).toBeVisible();
        await expect(controls.getByRole('button', {name: 'Konumuma git'})).toBeVisible();
        await expect(page.locator('.km-marker[title="Karaköy Katlı Otoparkı"]')).toBeVisible();
    });
});

test.describe('Mobile map-first layout', () => {
    test.use({viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true});

    test('opens on the map and shows feature details in a bottom sheet', async ({page}) => {
        await mockDatastore(page);

        await page.goto('/?map=ispark-otoparklar');
        const marker = page.locator('.km-marker[title="Karaköy Katlı Otoparkı"]');
        await expect(marker).toBeVisible();
        await expect(page.getByRole('complementary', {name: 'Harita kontrol paneli'})).not.toBeInViewport();

        await marker.click();
        const sheet = page.getByRole('region', {name: 'Seçili konum detayları'});
        await expect(sheet).toBeVisible();
        await expect(sheet.getByRole('heading', {name: 'Karaköy Katlı Otoparkı'})).toBeVisible();
        await expect(sheet).toHaveAttribute('data-snap', 'half');

        await sheet.getByRole('button', {name: 'Detayları tam ekran aç'}).press('Enter');
        await expect(sheet).toHaveAttribute('data-snap', 'full');
    });
});

test.describe('App shell', () => {
    test('switches maps with Ctrl+K and lists the map under recently viewed', async ({page}) => {
        await mockDatastore(page);

        await page.goto('/?map=ispark-otoparklar');
        const rail = page.getByRole('navigation', {name: 'Uygulama gezinmesi'});
        await expect(rail).toBeVisible();
        await expect(rail.getByRole('button', {name: 'Yan paneli daralt'})).toHaveAttribute('aria-expanded', 'true');

        await page.keyboard.press('ControlOrMeta+k');
        const switcher = page.getByRole('dialog', {name: 'Harita değiştir'});
        await expect(switcher).toBeVisible();
        const input = switcher.getByRole('combobox', {name: 'Harita ara'});
        await expect(input).toBeFocused();
        await expect(switcher.getByRole('group', {name: 'Son görüntülenenler'})).toContainText('İSPARK Otoparkları');

        await input.fill('ibb wifi');
        await input.press('Enter');
        await expect(switcher).toBeHidden();
        await expect(page).toHaveURL(/map=ibb-wifi/);

        await rail.getByRole('button', {name: 'Tüm haritalar'}).click();
        const recent = page.getByRole('navigation', {name: 'Son görüntülenen haritalar'});
        await expect(recent.getByRole('button').first()).toHaveText(/İBB WiFi/);
    });
});

test.describe('Dataset explorer', () => {
    test('opens dataset information from the panel and hands off to export', async ({page}) => {
        await mockDatastore(page);

        await page.goto('/?map=ispark-otoparklar');
        const sidebar = page.getByRole('complementary', {name: 'Harita kontrol paneli'});
        await expect(sidebar.getByRole('status')).toContainText('2 lokasyon bulundu');

        const opener = sidebar.getByRole('button', {name: 'Veri seti bilgisi'});
        await opener.click();
        const info = page.getByRole('dialog', {name: 'Veri seti bilgisi'});
        await expect(info).toBeVisible();
        await expect(info).toContainText('İBB Açık Veri Lisansı');
        await expect(info).toContainText('Canlı veri');
        await expect(info).toContainText('Geçerli kayıt oranı');

        await page.keyboard.press('Escape');
        await expect(info).toBeHidden();
        await expect(opener).toBeFocused();

        await opener.click();
        await info.getByRole('button', {name: 'Dışa aktar'}).click();
        await expect(page.getByRole('dialog', {name: 'Veri Dışa Aktarımı'})).toBeVisible();
    });
});

test.describe('Map state and legend', () => {
    test('writes the camera to the URL and restores it on reload', async ({page}) => {
        await mockDatastore(page);
        await page.goto('/?map=ispark-otoparklar');
        await expect(page.locator('.km-marker').first()).toBeVisible();
        await expect(page).toHaveURL(/lat=\d+\.\d{5}&lng=\d+\.\d{5}&z=\d+/);

        await page.getByRole('group', {name: 'Harita kontrolleri'}).getByRole('button', {name: 'Yakınlaştır'}).click();
        await expect(page).toHaveURL(/z=\d+/);
        const shared = new URL(page.url());
        const zoom = shared.searchParams.get('z');

        await page.goto(shared.pathname + shared.search);
        await expect(page.locator('.km-marker').first()).toBeVisible();
        // The fit-to-data step is skipped, so the shared camera survives the reload.
        await page.waitForTimeout(600);
        const reloaded = new URL(page.url());
        expect(reloaded.searchParams.get('z')).toBe(zoom);
        expect(reloaded.searchParams.get('lat')).toBe(shared.searchParams.get('lat'));
        expect(reloaded.searchParams.get('lng')).toBe(shared.searchParams.get('lng'));
    });

    test('shows a legend for the active layer and its overlays', async ({page}) => {
        await mockDatastore(page);
        await page.goto('/?map=ispark-otoparklar&heat=1');
        const toggle = page.getByRole('button', {name: 'Gösterge'});
        await expect(toggle).toHaveAttribute('aria-expanded', 'true');
        const legend = page.getByRole('list', {name: 'Harita göstergesi'});
        await expect(legend).toContainText('İSPARK Otoparkları');
        await expect(legend).toContainText('Seçili konum');
        await expect(legend).toContainText('Yoğunluk');
        await toggle.click();
        await expect(legend).toBeHidden();
    });

    test('vector view keeps its map when the theme changes', async ({page}) => {
        const workerErrors: string[] = [];
        page.on('console', (message) => {
            if (message.type() === 'error' && /worker/i.test(message.text())) workerErrors.push(message.text());
        });
        await mockDatastore(page);
        // Minimal offline style; the real tile styles are not reachable in CI.
        await page.route('**/tiles.openfreemap.org/styles/**', (route) => route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({version: 8, sources: {}, layers: [{id: 'bg', type: 'background', paint: {'background-color': '#dde3ea'}}]}),
        }));

        await page.goto('/?map=ispark-otoparklar');
        await switchToVector(page);
        const vector = page.getByRole('region', {name: 'Vektör harita görünümü (MapLibre GL)'});
        await expect(vector.locator('canvas')).toBeVisible();
        await expect(page).toHaveURL(/lat=/);

        await vector.locator('canvas').evaluate((canvas) => {
            (canvas as HTMLCanvasElement & {__keep?: boolean}).__keep = true;
        });
        await page.getByRole('navigation', {name: 'Uygulama gezinmesi'}).getByRole('button', {name: /temaya geç/}).click();
        await page.waitForTimeout(300);
        const kept = await vector.locator('canvas').evaluate((canvas) => Boolean((canvas as HTMLCanvasElement & {__keep?: boolean}).__keep));
        expect(kept).toBe(true);
        // MapLibre's worker must load from the bundle, or no data layer is drawn.
        await page.waitForTimeout(1000);
        expect(workerErrors).toEqual([]);
    });
});

/** Switches the map to the MapLibre engine through the layers popover. */
const switchToVector = async (page: Page) => {
    await page.getByRole('button', {name: /^Katmanlar/}).click();
    const layers = page.getByRole('group', {name: 'Harita katmanları'});
    // The radio is visually hidden inside its card; click the card, as a user does.
    await layers.getByText('Vektör', {exact: true}).click();
    await expect(layers.getByRole('radio', {name: /Vektör/})).toBeChecked();
    await page.keyboard.press('Escape');
};

test('layers popover switches overlays and closes back to its button', async ({page}) => {
    await mockDatastore(page);
    await page.goto('/?map=ispark-otoparklar');
    const button = page.getByRole('button', {name: /^Katmanlar/});
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    const layers = page.getByRole('group', {name: 'Harita katmanları'});
    await expect(layers.getByRole('radio', {name: /Raster/})).toBeChecked();
    await layers.getByRole('switch', {name: /Isı haritası/}).check();
    await expect(page).toHaveURL(/heat=1/);
    await expect(page.getByRole('list', {name: 'Harita göstergesi'})).toContainText('Yoğunluk');
    // Without a location the nearby switch explains why it is off.
    await expect(layers.getByRole('switch', {name: /Yakınımdakiler/})).toBeDisabled();

    await page.keyboard.press('Escape');
    await expect(layers).toBeHidden();
    await expect(button).toBeFocused();
    await expect(button).toContainText('1');

    // A click on the map closes it too.
    await button.click();
    await page.mouse.click(900, 300);
    await expect(layers).toBeHidden();
});

test('plans a route in the side panel instead of a dialog', async ({page}) => {
    await mockDatastore(page);
    await page.goto('/?map=ispark-otoparklar');
    const sidebar = page.getByRole('complementary', {name: 'Harita kontrol paneli'});
    await sidebar.getByRole('button', {name: 'Karaköy Katlı Otoparkı: rotaya ekle'}).click();
    await sidebar.getByRole('button', {name: 'Kadıköy Meydan Otoparkı: rotaya ekle'}).click();
    await expect(sidebar.getByRole('button', {name: 'Karaköy Katlı Otoparkı: rotadan çıkar'})).toHaveAttribute('aria-pressed', 'true');

    await sidebar.getByRole('button', {name: 'Rota (2)'}).click();
    const planner = sidebar.getByRole('region', {name: 'Rota planlayıcı'});
    await expect(planner.getByRole('list', {name: 'Rota durakları'}).getByRole('listitem')).toHaveCount(2);
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByRole('list', {name: 'Harita göstergesi'})).toContainText('Çok duraklı rota');

    await planner.getByRole('button', {name: 'Karaköy Katlı Otoparkı durağını kaldır'}).click();
    await expect(planner.getByRole('list', {name: 'Rota durakları'}).getByRole('listitem')).toHaveCount(1);

    // The rail opens the same view; the back button returns to the list.
    await planner.getByRole('button', {name: 'Listeye dön'}).click();
    await expect(sidebar.getByRole('status')).toContainText('lokasyon');
    const rail = page.getByRole('navigation', {name: 'Uygulama gezinmesi'});
    await rail.getByRole('button', {name: 'İlçe karşılaştırma'}).click();
    await expect(sidebar.getByRole('table', {name: 'İlçe karşılaştırması'})).toContainText('Kadıköy');
    await expect(rail.getByRole('button', {name: 'İlçe karşılaştırma'})).toHaveAttribute('aria-pressed', 'true');
});

/** Pixels close to the user-position blue (#2563eb) in a screenshot of the element. */
const countUserDotPixels = async (page: Page, element: Locator) => {
    const png = (await element.screenshot()).toString('base64');
    return page.evaluate(async (data) => {
        const image = new Image();
        image.src = `data:image/png;base64,${data}`;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext('2d')!;
        context.drawImage(image, 0, 0);
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        let count = 0;
        for (let i = 0; i < pixels.length; i += 4) {
            if (Math.abs(pixels[i] - 37) < 25 && Math.abs(pixels[i + 1] - 99) < 25 && Math.abs(pixels[i + 2] - 235) < 25) count += 1;
        }
        return count;
    }, png);
};

test.describe('Vector overlays', () => {
    test.use({geolocation: {latitude: 41.0082, longitude: 28.9784}, permissions: ['geolocation']});

    test('draws heatmap, nearby radius and the user position without layer errors', async ({page}) => {
        const problems: string[] = [];
        page.on('pageerror', (error) => problems.push(error.message));
        page.on('console', (message) => {
            if ((message.type() === 'error' || message.type() === 'warning') && /katman|\blayer\b|\bsource\b/i.test(message.text())) {
                problems.push(message.text());
            }
        });
        await mockDatastore(page);
        await page.route('**/tiles.openfreemap.org/styles/**', (route) => route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({version: 8, sources: {}, layers: [{id: 'bg', type: 'background', paint: {'background-color': '#dde3ea'}}]}),
        }));

        await page.goto('/?map=ispark-otoparklar&heat=1&nearby=1&radius=5');
        await switchToVector(page);
        const vector = page.getByRole('region', {name: 'Vektör harita görünümü (MapLibre GL)'});
        await expect(vector.locator('canvas')).toBeVisible();

        const legend = page.getByRole('list', {name: 'Harita göstergesi'});
        await expect(legend).toContainText('Yoğunluk');
        await expect(legend).toContainText('Yakınımda: 5 km');
        await expect(legend).toContainText('Konumunuz');

        // The shared control stack drives the MapLibre camera.
        await expect(page).toHaveURL(/z=/);
        const zoomBefore = Number(new URL(page.url()).searchParams.get('z'));
        await page.getByRole('group', {name: 'Harita kontrolleri'}).getByRole('button', {name: 'Yakınlaştır'}).click();
        await expect.poll(() => Number(new URL(page.url()).searchParams.get('z'))).toBeGreaterThan(zoomBefore);

        // The user position is drawn on the GL canvas, and drawn again after a style swap.
        await page.getByRole('group', {name: 'Harita kontrolleri'}).getByRole('button', {name: 'Konumuma git'}).click();
        await page.waitForTimeout(1200);
        expect(await countUserDotPixels(page, vector)).toBeGreaterThan(40);
        await page.getByRole('navigation', {name: 'Uygulama gezinmesi'}).getByRole('button', {name: /temaya geç/}).click();
        await page.waitForTimeout(1200);
        expect(await countUserDotPixels(page, vector)).toBeGreaterThan(40);
        expect(problems).toEqual([]);
    });
});

test('switching to the vector view right after load raises no page error', async ({page}) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.stack ?? String(error)));
    await mockDatastore(page);
    await page.route('**/tiles.openfreemap.org/styles/**', (route) => route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({version: 8, sources: {}, layers: [{id: 'bg', type: 'background', paint: {'background-color': '#dde3ea'}}]}),
    }));
    await page.goto('/?map=ispark-otoparklar');
    await expect(page.locator('.km-marker').first()).toBeVisible();
    await switchToVector(page);
    await expect(page.locator('.maplibregl-canvas')).toBeVisible();
    await page.waitForTimeout(800);
    expect(errors).toEqual([]);
});
