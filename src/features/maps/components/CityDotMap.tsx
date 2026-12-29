import {resolveAssetUrl} from '../../../utils/assetUtils.ts';

/** Matches the viewBox written by scripts/generate-city-dots.mjs. */
const ASPECT_RATIO = '1200 / 808';

/** Drawn as a mask so the dots take their colour from the theme tokens. */
const maskStyle = (file: string) => {
    const image = `url("${resolveAssetUrl(`images/city/${file}.svg`)}")`;
    return {
        maskImage: image,
        WebkitMaskImage: image,
        maskSize: '100% 100%',
        WebkitMaskSize: '100% 100%',
    };
};

interface CityDotMapProps {
    /** Map ids that have a highlight file in public/images/city/. */
    layerIds: readonly string[];
    activeLayerId: string;
}

/** İstanbul drawn only from coordinates in the İBB datasets; the active layer is lit. */
export const CityDotMap = ({layerIds, activeLayerId}: CityDotMapProps) => (
    <div
        role="img"
        aria-label="İBB veri setlerindeki konumlardan oluşan İstanbul haritası"
        className="relative w-full"
        style={{aspectRatio: ASPECT_RATIO}}
    >
        <div className="absolute inset-0 bg-accent opacity-45" style={maskStyle('all')} />
        {layerIds.map((id) => (
            <div
                key={id}
                className="absolute inset-0 bg-(--select) transition-opacity duration-(--dur-slow) ease-standard"
                style={{...maskStyle(id), opacity: id === activeLayerId ? 1 : 0}}
            />
        ))}
        <span aria-hidden="true" className="absolute left-[24%] top-[76%] text-xs italic text-fg-muted">
            Marmara Denizi
        </span>
    </div>
);
