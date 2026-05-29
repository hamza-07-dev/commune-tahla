import { useState } from 'react';

/*
|--------------------------------------------------------------------------
| ArticleImage
|--------------------------------------------------------------------------
| Smart image component with fallback placeholder on load error.
|
| Props:
|   src       — image URL (from article.image_url)
|   alt       — alt text
|   variant   — 'banner' | 'thumb' | 'detail'
|   emoji     — placeholder emoji (default '📰')
*/

export default function ArticleImage({
  src,
  alt       = 'Article image',
  variant   = 'thumb',
  emoji     = '📰',
}) {
  const [error, setError] = useState(false);

  const className = {
    banner: 'media-banner',
    thumb:  'media-thumb',
    detail: 'article-detail-image',
  }[variant] ?? 'media-thumb';

  const placeholderClass = {
    banner: 'media-banner-placeholder',
    thumb:  'media-thumb-placeholder',
    detail: 'media-banner-placeholder',
  }[variant] ?? 'media-thumb-placeholder';

  if (!src || error) {
    return (
      <div className={placeholderClass} aria-hidden>
        {emoji}
      </div>
    );
  }

  return (
    <img
        src={src}
        alt={alt}
        className={className}
        onError={() => setError(true)}
        loading="lazy"
        decoding="async"    
    />
  );
}