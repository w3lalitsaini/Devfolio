import { useEffect, useRef, useState } from 'react';
import ResumePreview from '../ResumePreview';
import WebsitePreview from '../WebsitePreview';

export default function LiveTemplateThumbnail({ type = 'website', templateId = 'template1', content }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(type === 'resume' ? 0.38 : 0.34);
  const baseWidth = type === 'resume' ? 794 : 960;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const update = () => {
      const width = el.clientWidth;
      if (width > 0) setScale(width / baseWidth);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [baseWidth]);

  return (
    <div ref={containerRef} className="live-thumb-stage" aria-hidden="true">
      <div
        className={type === 'resume' ? 'live-thumb-scale-resume' : 'live-thumb-scale-website'}
        style={{ transform: `scale(${scale})` }}
      >
        {type === 'resume' ? (
          <ResumePreview resumeData={content} templateId={templateId} embedded />
        ) : (
          <WebsitePreview content={content} templateId={templateId} />
        )}
      </div>
    </div>
  );
}
