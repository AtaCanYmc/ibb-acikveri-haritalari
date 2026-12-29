import {useMemo, useState, type FormEvent, type MouseEvent} from 'react';
import {ArrowRight, Contrast, ExternalLink, Github, Moon, Search, Sun, X} from 'lucide-react';
import clsx from 'clsx';
import {mapRegistry, TOTAL_CATEGORY_COUNT, TOTAL_MAP_COUNT} from '../config/mapRegistry.ts';
import type {MapDefinition} from '../types/mapData.ts';
import {getCategoryConfig} from '../utils/categoryMeta.ts';
import {searchMaps} from '../utils/searchUtils.ts';
import {resolveAssetUrl} from '../../../utils/assetUtils.ts';
import {sanitizeUrl} from '../../../utils/security.ts';
import {getRecentMapIds} from '../utils/offlineCache.ts';
import {mapSwitcherShortcutLabel} from '../hooks/useMapSwitcherShortcut.ts';
import {Button, buttonClassName, Chip, EmptyState, IconButton} from '../../../components/ui/index.ts';
import {CityDotMap} from './CityDotMap.tsx';

interface HomePageProps {
    onSelectMap: (mapId: string) => void;
    /** Opens the Ctrl/Cmd+K map switcher. */
    onOpenMapSwitcher?: () => void;
    isDarkMode: boolean;
    onToggleTheme: () => void;
    isHighContrast?: boolean;
    onToggleHighContrast?: () => void;
}

const REPOSITORY_URL = 'https://github.com/AtaCanYmc/ibb-acikveri-haritalari';
const SDK_URL = 'https://github.com/AtaCanYmc/istanbul-open-data-js';
const ALL_CATEGORIES = 'all';

/** Each id has a dot file in public/images/city/ (scripts/generate-city-dots.mjs). */
const HERO_LAYERS = [
    {id: 'ispark-otoparklar', label: 'İSPARK otoparkları'},
    {id: 'ibb-wifi', label: 'Ücretsiz İBB WiFi'},
    {id: 'itfaiye-istasyonlari', label: 'İtfaiye istasyonları'},
    {id: 'halk-ekmek-bufeleri', label: 'Halk Ekmek büfeleri'},
] as const;
const HERO_LAYER_IDS = HERO_LAYERS.map((layer) => layer.id);

const CAPABILITIES = [
    {
        title: 'Görünümü bağlantıyla paylaşın',
        text: 'Harita, konum, yakınlık ve filtreler adres çubuğunda durur. Bağlantıyı açan kişi aynı ekranı görür.',
    },
    {
        title: 'Yakınınızdakini bulun',
        text: '1–25 km yarıçapta arayın, mesafe ölçün, birden çok durağı sıralayıp Google Maps’e aktarın.',
    },
    {
        title: 'Çevrimdışı devam edin',
        text: 'Açtığınız katmanlar tarayıcınızda saklanır. Bağlantı koptuğunda son kayıtlı veri gösterilir.',
    },
    {
        title: 'Veriyi alıp götürün',
        text: 'Listelenen noktaları GeoJSON, CSV, JSON, PNG ya da tek dosyalık HTML harita olarak indirin.',
    },
];

const FOOTER_LINKS = [
    {label: 'İBB Açık Veri Portalı', href: 'https://data.ibb.gov.tr'},
    {label: 'Kaynak kod', href: REPOSITORY_URL},
    {label: 'Veri seti kataloğu', href: `${REPOSITORY_URL}/blob/main/docs/DATASETS.md`},
    {label: 'istanbul-open-data-js', href: SDK_URL},
    {label: 'Hata bildir', href: `${REPOSITORY_URL}/issues/new/choose`},
];

export const HomePage = ({
    onSelectMap,
    onOpenMapSwitcher,
    isDarkMode,
    onToggleTheme,
    isHighContrast = false,
    onToggleHighContrast,
}: HomePageProps) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);
    const [activeHeroLayer, setActiveHeroLayer] = useState<string>(HERO_LAYERS[0].id);
    const [recentMaps] = useState(() =>
        getRecentMapIds(4)
            .map((id) => mapRegistry.find((map) => map.id === id))
            .filter((map): map is MapDefinition => Boolean(map)),
    );

    const categories = useMemo(() => {
        const counts = new Map<string, number>();
        for (const map of mapRegistry) {
            counts.set(map.category, (counts.get(map.category) ?? 0) + 1);
        }
        return [...counts];
    }, []);

    const filteredMaps = useMemo(
        () => searchMaps(mapRegistry, searchQuery, selectedCategory),
        [searchQuery, selectedCategory],
    );

    const groupedMaps = useMemo(() => {
        const groups = new Map<string, MapDefinition[]>();
        for (const map of filteredMaps) {
            groups.set(map.category, [...(groups.get(map.category) ?? []), map]);
        }
        return [...groups];
    }, [filteredMaps]);

    const resetFilters = () => {
        setSearchQuery('');
        setSelectedCategory(ALL_CATEGORIES);
    };

    const handleSearchSubmit = (event: FormEvent) => {
        event.preventDefault();
        if (filteredMaps.length === 1) {
            onSelectMap(filteredMaps[0].id);
            return;
        }
        document.getElementById('katmanlar')?.scrollIntoView({behavior: 'smooth', block: 'start'});
    };

    // Real links, so layers can be opened in a new tab; a plain click stays in the app.
    const mapLinkProps = (mapId: string) => ({
        href: `?map=${mapId}`,
        onClick: (event: MouseEvent) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onSelectMap(mapId);
        },
    });

    return (
        <div className="flex min-h-screen flex-col bg-canvas text-fg">
            <header className="sticky top-0 z-(--z-header) border-b border-line bg-surface-raised">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <img src={resolveAssetUrl('logo.svg')} alt="" width={32} height={32} className="shrink-0" />
                        <span className="truncate text-sm font-semibold">
                            <span className="sm:hidden">İstanbul Haritaları</span>
                            <span className="hidden sm:inline">İstanbul Açık Veri Haritaları</span>
                        </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        {onOpenMapSwitcher && (
                            <button
                                type="button"
                                onClick={onOpenMapSwitcher}
                                aria-keyshortcuts="Control+K Meta+K"
                                aria-label="Harita ara"
                                title={`Harita ara (${mapSwitcherShortcutLabel()})`}
                                className={buttonClassName('secondary', 'md', 'h-11')}
                            >
                                <Search size={16} aria-hidden="true" />
                                <span className="hidden md:inline">Harita ara</span>
                                <kbd aria-hidden="true" className="hidden rounded border border-line bg-surface-2 px-1.5 font-mono text-xs text-fg-muted md:inline">
                                    {mapSwitcherShortcutLabel()}
                                </kbd>
                            </button>
                        )}
                        <a
                            href={REPOSITORY_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub deposu"
                            title="GitHub deposu"
                            className={buttonClassName('secondary', 'md', 'hidden h-11 w-11 px-0 sm:inline-flex')}
                        >
                            <Github size={18} aria-hidden="true" />
                        </a>
                        {onToggleHighContrast && (
                            <IconButton
                                size="lg"
                                aria-pressed={isHighContrast}
                                label={isHighContrast ? 'Yüksek kontrast temasını kapat' : 'Yüksek kontrast temasını aç'}
                                icon={<Contrast size={18} />}
                                onClick={onToggleHighContrast}
                            />
                        )}
                        <IconButton
                            size="lg"
                            label={isDarkMode ? 'Açık temaya geç' : 'Koyu temaya geç'}
                            icon={isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                            onClick={onToggleTheme}
                        />
                    </div>
                </div>
            </header>

            <main className="flex-1">
                <section className="border-b border-line bg-surface">
                    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-16">
                        <div className="lg:col-span-5">
                            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl">
                                İstanbul’un açık verisi, haritada.
                            </h1>
                            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-fg-muted">
                                İBB Açık Veri Portalı’ndaki {TOTAL_MAP_COUNT} konum katmanını arayın, filtreleyin ve yol tarifi alın.
                                Üyelik ve kurulum gerekmez.
                            </p>

                            <form role="search" onSubmit={handleSearchSubmit} className="relative mt-7 max-w-md">
                                <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
                                <input
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Escape') setSearchQuery('');
                                    }}
                                    aria-label="Katmanlarda ara"
                                    placeholder="Otopark, hastane, pazar, tiyatro…"
                                    className="h-12 w-full rounded-control border border-line-strong bg-surface pl-11 pr-12 text-base text-fg placeholder:text-fg-subtle [&::-webkit-search-cancel-button]:hidden"
                                />
                                {searchQuery && (
                                    <IconButton
                                        variant="ghost"
                                        label="Aramayı temizle"
                                        icon={<X size={18} />}
                                        onClick={() => setSearchQuery('')}
                                        className="absolute right-1 top-1"
                                    />
                                )}
                            </form>
                            <p aria-live="polite" className="mt-2 min-h-5 text-sm text-fg-muted">
                                {searchQuery.trim() && (
                                    filteredMaps.length > 0
                                        ? <a href="#katmanlar" className="font-medium text-accent-fg hover:underline">{filteredMaps.length} katman bulundu, listeye git</a>
                                        : 'Eşleşen katman yok'
                                )}
                            </p>

                            {recentMaps.length > 0 && (
                                <nav aria-label="Son görüntülenen haritalar" className="mt-3">
                                    <p className="mb-2 text-sm text-fg-muted">Kaldığınız yerden</p>
                                    <div className="flex flex-wrap gap-2">
                                        {recentMaps.map((map) => (
                                            <Chip key={map.id} className="h-10" onClick={() => onSelectMap(map.id)}>{map.title}</Chip>
                                        ))}
                                    </div>
                                </nav>
                            )}
                        </div>

                        <div className="lg:col-span-7">
                            <CityDotMap layerIds={HERO_LAYER_IDS} activeLayerId={activeHeroLayer} />
                            <ul className="mt-4 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                                {HERO_LAYERS.map((layer) => (
                                    <li key={layer.id} className="border-t border-line">
                                        <a
                                            {...mapLinkProps(layer.id)}
                                            onMouseEnter={() => setActiveHeroLayer(layer.id)}
                                            onFocus={() => setActiveHeroLayer(layer.id)}
                                            className="group flex min-h-11 items-center gap-2.5 text-sm font-medium hover:text-accent-fg"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className={clsx(
                                                    'h-2.5 w-2.5 rounded-full border transition-colors duration-(--dur-base)',
                                                    layer.id === activeHeroLayer ? 'border-(--select) bg-(--select)' : 'border-line-strong',
                                                )}
                                            />
                                            <span className="flex-1">{layer.label}</span>
                                            <ArrowRight size={16} aria-hidden="true" className="text-fg-subtle group-hover:text-accent-fg" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-3 text-xs leading-relaxed text-fg-muted">
                                Kıyı çizgisi çizilmedi. Her nokta, İBB veri setlerinde konumu olan en az bir kayda karşılık gelir.
                            </p>
                        </div>
                    </div>
                </section>

                <section id="katmanlar" aria-labelledby="katmanlar-baslik" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-12 sm:px-6 sm:py-16">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h2 id="katmanlar-baslik" className="text-2xl font-bold tracking-tight">Katmanlar</h2>
                        <p className="text-sm text-fg-muted">
                            {filteredMaps.length === TOTAL_MAP_COUNT
                                ? `${TOTAL_CATEGORY_COUNT} kategoride ${TOTAL_MAP_COUNT} katman`
                                : `${TOTAL_MAP_COUNT} katmandan ${filteredMaps.length} tanesi`}
                        </p>
                    </div>

                    <div role="group" aria-label="Kategori filtresi" className="custom-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
                        <Chip
                            className="h-10 shrink-0"
                            pressed={selectedCategory === ALL_CATEGORIES}
                            onClick={() => setSelectedCategory(ALL_CATEGORIES)}
                        >
                            Tümü
                        </Chip>
                        {categories.map(([category, count]) => (
                            <Chip
                                key={category}
                                className="h-10 shrink-0"
                                pressed={selectedCategory === category}
                                count={count}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </Chip>
                        ))}
                    </div>

                    {filteredMaps.length === 0 ? (
                        <div className="mt-10">
                            <EmptyState
                                title={`“${searchQuery.trim()}” ile eşleşen katman yok`}
                                description="Arama yalnızca katman adlarına ve açıklamalarına bakar. Otopark, hastane veya pazar gibi bir sözcük deneyin."
                                action={<Button onClick={resetFilters}>Tüm katmanları göster</Button>}
                            />
                        </div>
                    ) : (
                        <div className="mt-6">
                            {groupedMaps.map(([category, maps]) => {
                                const config = getCategoryConfig(category);
                                return (
                                    <section key={category} aria-label={category} className="grid gap-x-12 gap-y-3 border-t border-line py-7 lg:grid-cols-12">
                                        <div className="lg:col-span-4">
                                            <div className="flex items-center gap-3 lg:sticky lg:top-24">
                                                <img src={config.iconUrl} alt="" width={36} height={36} loading="lazy" className="shrink-0" />
                                                <div>
                                                    <h3 className="text-lg font-semibold leading-tight">{category}</h3>
                                                    <p className="mt-0.5 text-sm text-fg-muted">{config.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="divide-y divide-line lg:col-span-8 lg:-mt-3.5">
                                            {maps.map((map) => (
                                                <li key={map.id} className="flex items-start gap-3">
                                                    <a {...mapLinkProps(map.id)} className="group min-w-0 flex-1 py-3.5">
                                                        <span className="flex items-center gap-2 font-semibold group-hover:text-accent-fg">
                                                            {map.title}
                                                            <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-fg-subtle group-hover:text-accent-fg" />
                                                        </span>
                                                        <span className="mt-1 block max-w-[62ch] text-sm leading-relaxed text-fg-muted">{map.description}</span>
                                                    </a>
                                                    <a
                                                        href={sanitizeUrl(map.sourceUrl)}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label={`${map.title}: portaldaki veri seti`}
                                                        className="mt-1.5 inline-flex min-h-10 shrink-0 items-center gap-1.5 text-sm text-fg-muted hover:text-accent-fg hover:underline"
                                                    >
                                                        <span className="hidden sm:inline">Veri seti</span>
                                                        <ExternalLink size={14} aria-hidden="true" />
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                );
                            })}
                        </div>
                    )}
                </section>

                <section aria-labelledby="ozellikler-baslik" className="border-y border-line bg-surface">
                    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
                        <h2 id="ozellikler-baslik" className="text-2xl font-bold tracking-tight">Haritada neler yapabilirsiniz</h2>
                        <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
                            {CAPABILITIES.map((item) => (
                                <div key={item.title}>
                                    <dt className="font-semibold">{item.title}</dt>
                                    <dd className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-fg-muted">{item.text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <section aria-labelledby="gelistirici-baslik" className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                        <h2 id="gelistirici-baslik" className="text-2xl font-bold tracking-tight">Aynı veriyi kendi projenizde kullanın</h2>
                        <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                            Bu uygulama verisini açık kaynak <span className="font-mono">istanbul-open-data-js</span> paketiyle çeker.
                            Paket TypeScript istemcisi, komut satırı aracı ve MCP sunucusu içerir.
                        </p>
                        <a
                            href={SDK_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={buttonClassName('secondary', 'md', 'mt-5 h-11')}
                        >
                            SDK’yı GitHub’da aç
                            <ExternalLink size={14} aria-hidden="true" />
                        </a>
                    </div>
                    <pre tabIndex={0} aria-label="SDK örnek kodu" className="custom-scrollbar min-w-0 overflow-x-auto rounded-card border border-line bg-surface p-5 font-mono text-[13px] leading-relaxed lg:col-span-7">
                        <code>{`// npm install istanbul-open-data-js
import { IstanbulAPI, toGeoJSON } from "istanbul-open-data-js";

const api = new IstanbulAPI();

// İSPARK otoparkları
const page = await api.ckan.searchDatastore(
  "f4f56e58-5210-4f17-b852-effe356a890c",
  { limit: 100 },
);

const geojson = toGeoJSON(page.records);`}</code>
                    </pre>
                </section>
            </main>

            <footer className="border-t border-line bg-surface">
                <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-fg-muted sm:px-6">
                    <nav aria-label="Proje bağlantıları">
                        <ul className="flex flex-wrap gap-x-6">
                            {FOOTER_LINKS.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center hover:text-accent-fg hover:underline">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <p className="mt-4 max-w-[80ch] leading-relaxed">
                        Bağımsız bir açık kaynak projesidir, İstanbul Büyükşehir Belediyesi’nin resmî uygulaması değildir.
                        Veriler İBB Açık Veri Lisansı, kaynak kod Apache 2.0 ile sunulur.
                    </p>
                </div>
            </footer>
        </div>
    );
};
