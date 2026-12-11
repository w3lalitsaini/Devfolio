import { Link } from 'react-router-dom';
import { portfolioDemos, resumeDemos } from '../../data/demos';
import LiveTemplateThumbnail from './LiveTemplateThumbnail';

const TemplateCard = ({ id, name, description, layoutStyle, colorStyle, demo, portfolioType = 'website', onPreview }) => {
  const demoList = portfolioType === 'resume' ? resumeDemos : portfolioDemos;
  const demoObj = demoList.find((item) => item.id === demo) || demoList[0];

  return (
    <article className={`template-card premium-${id}`}>
      <div className="demo-thumb-box">
        <LiveTemplateThumbnail
          type={portfolioType}
          templateId={id}
          content={demoObj?.content}
        />
      </div>
      <div className="template-card-caption">
        <div>
          <p className="eyebrow" style={{ marginBottom: '4px', fontSize: '8px' }}>
            {layoutStyle || 'Layout'} · {colorStyle || 'Editorial'}
          </p>
          <h3>{name}</h3>
          <p>{description}</p>
        </div>
      </div>
      <div className="demo-card-actions" style={{ padding: '0 16px 16px' }}>
        <Link className="primary-action" style={{ fontSize: '11px', padding: '8px 12px' }} to={`/create/${id}?type=${portfolioType}&demo=${demoObj?.id || ''}`}>
          Use Template ↗
        </Link>
        {onPreview && (
          <button
            type="button"
            className="preview-btn-outline"
            onClick={() => onPreview({ templateId: id, type: portfolioType, name, demoObj })}
          >
            Preview
          </button>
        )}
      </div>
    </article>
  );
};

export default TemplateCard;
