import type { SocialPost } from '@/lib/content/types';
import { SocialIcon } from '@/components/ui/social-icon';

/**
 * Displays a curated social post. Official oEmbed markup is sanitised at save
 * time (allow-listed iframes only). Without embed markup we show a plain card
 * linking to the post, which needs no third-party script.
 */
export function SocialEmbed({ post }: { post: SocialPost }) {
  if (post.embedHtml) {
    return <div className="overflow-hidden border border-rule" dangerouslySetInnerHTML={{ __html: post.embedHtml }} />;
  }
  return (
    <a href={post.url} target="_blank" rel="noopener" className="block border border-rule p-4 hover:border-ink">
      <div className="flex items-center gap-2 font-sans text-meta text-muted">
        <SocialIcon platform={post.platform} className="h-4 w-4" />
        <span className="uppercase tracking-kicker">{post.platform}</span>
      </div>
      {post.thumbnailUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.thumbnailUrl} alt="" className="mt-3 aspect-video w-full object-cover" loading="lazy" />
      ) : null}
      <p className="mt-3 font-serif text-base">{post.title ?? post.url}</p>
    </a>
  );
}
