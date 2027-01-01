/** An attraction's card picture: its illustration (owner, 31 Dec 2026). The name beside it says what it is. */
import { placeScene } from '@/data/placeScenes';
import { destinationPath } from '@/data/neTaxonomy';
import { hasRealPhotos } from '@/data/realPhotoPaths';
import { SceneArt } from './SceneArt';

export function DestinationCardPhoto({ slug, name, className, sizes }: { slug: string; name: string; className: string; sizes?: string }) {
  const scene = placeScene(slug);
  if (!scene) {
    return (
      <div className={`relative flex items-end overflow-hidden bg-xt-pine p-5 ${className}`}>
        <span className="xt-display text-[28px] leading-[0.95] text-[#EAF0EA]">{name}</span>
      </div>
    );
  }
  const path = destinationPath(slug);
  return <SceneArt name={scene} decorative peek={hasRealPhotos(path) ? path : undefined} className={className} sizes={sizes ?? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'} />;
}
