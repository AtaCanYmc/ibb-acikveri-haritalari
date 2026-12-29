import {Copy, Check, ExternalLink} from 'lucide-react';
import {useState, useEffect, useRef} from 'react';
import {Button, Dialog} from './ui/index.ts';

interface DeveloperDocsModalProps {
    isOpen: boolean;
    onClose: () => void;
    /** Kept for API compatibility; colours come from design tokens. */
    isDarkMode?: boolean;
}

const CodeBlock = ({code}: { code: string }) => {
    const [copied, setCopied] = useState(false);
    const resetTimerRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        return () => {
            window.clearTimeout(resetTimerRef.current);
        };
    }, []);

    const handleCopy = async () => {
        if (!navigator.clipboard?.writeText) {
            return;
        }
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            window.clearTimeout(resetTimerRef.current);
            resetTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error('Clipboard copy failed:', error);
        }
    };

    return (
        <div className="relative group mt-2 mb-4">
            <div className="absolute right-2 top-2 z-10">
                <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Kodu kopyala"
                    className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-control border border-line bg-surface p-2 text-fg-muted transition-colors hover:text-fg"
                    title="Kodu kopyala"
                >
                    {copied ? <Check size={15} className="text-ok" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                    <span className="sr-only" aria-live="polite">{copied ? 'Kopyalandı' : ''}</span>
                </button>
            </div>
            <pre className="custom-scrollbar overflow-x-auto rounded-card border border-line bg-surface-2 p-4 font-mono text-xs leading-relaxed text-fg">
                <code>{code}</code>
            </pre>
        </div>
    );
};

export const DeveloperDocsModal = ({isOpen, onClose}: DeveloperDocsModalProps) => (
    <Dialog
        open={isOpen}
        onClose={onClose}
        size="lg"
        title="Geliştirici Dokümantasyonu"
        description="İstanbul Açık Veri Portalı API servislerini kendi projelerinizde kullanın."
        closeLabel="Dokümantasyonu kapat"
        footer={(
            <div className="flex justify-end">
                <Button variant="secondary" onClick={onClose}>Kapat</Button>
            </div>
        )}
    >
        <div className="space-y-6 text-sm leading-relaxed">
            <section>
                <h3 className="font-bold text-sm mb-1.5 flex items-center justify-between">
                    <span>istanbul-open-data-js SDK</span>
                    <a
                        href="https://www.npmjs.com/package/istanbul-open-data-js"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 font-mono text-xs text-accent-fg hover:underline"
                    >
                        npm sayfası <ExternalLink size={12} />
                    </a>
                </h3>
                <p className="text-fg-muted">
                    Bu harita projesinin veri katmanını besleyen, İstanbul Büyükşehir Belediyesi Açık Veri Portalı için geliştirilmiş tip güvenli (TypeScript) açık kaynak API kütüphanesidir.
                </p>
            </section>

            <section>
                <h3 className="font-bold text-sm mb-1.5">Kurulum</h3>
                <p className="mb-2 text-fg-muted">
                    Projenize npm, pnpm veya yarn ile ekleyebilirsiniz:
                </p>
                <CodeBlock
                    code="npm install istanbul-open-data-js"
                />
            </section>

            <section>
                <h3 className="font-bold text-sm mb-1.5">Örnek Kullanım</h3>
                <p className="mb-2 text-fg-muted">
                    SDK asenkron Promise tabanlıdır:
                </p>
                <CodeBlock
                    code={`import { IstanbulAPI, toGeoJSON, extractCoordinates } from "istanbul-open-data-js";

const api = new IstanbulAPI({ timeoutMs: 15000, retry: { retries: 2 } });

// İBB CKAN Datastore kaynağını sorgulama ve RFC 7946 GeoJSON'a dönüştürme
const page = await api.ckan.searchDatastore("f4f56e58-5210-4f17-b852-effe356a890c", { limit: 100 });
const geojson = toGeoJSON(page.records);

// Koordinat çıkarma ([boylam, enlem] sıralaması)
const coords = extractCoordinates(page.records[0]);`}
                />
            </section>

            <section>
                <h3 className="font-bold text-sm mb-1.5">API Kullanım Şartları ve Veri Lisansı</h3>
                <p className="text-fg-muted">
                    Tüm harita verileri İstanbul Büyükşehir Belediyesi Açık Veri Portalı (data.ibb.gov.tr) üzerinden{' '}
                    <strong className="text-fg">İBB Açık Veri Lisansı</strong> ile
                    sunulmaktadır. Verileri yeniden kullanırken kaynak kurum atfı yapılmalı, yüksek frekanslı isteklerde
                    istemci önbelleklemesi kullanılmalıdır.
                </p>
            </section>

            <section>
                <h3 className="font-bold text-sm mb-2">Desteklenen Veri Servisleri</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px]">
                    {['İSPARK Otoparkları', 'İBB WiFi', 'Sağlık Kurumları', 'İtfaiye İstasyonları', 'Semt Pazarları', 'Park & Yeşil Alanlar', 'Kütüphaneler', 'Kültür & Müze', 'Atık Tesisleri'].map((item) => (
                        <div
                            key={item}
                            className="flex items-center gap-1.5 rounded-control border border-line bg-surface-2 p-2 text-fg-muted"
                        >
                            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span className="truncate">{item}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    </Dialog>
);
