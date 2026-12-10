import { Link } from "react-router-dom";

const TemplateCard = ({ id, name, description, demo, portfolioType = 'website' }) => {
  return (
    <article className={`template-card premium-${id}`}>
      <Link to={`/create/${id}?type=${portfolioType}&demo=${demo}`} className="template-card-preview" aria-label={`Preview ${name}`}>
        <span className="template-preview-kicker">DEVFOLIO / SELECTED WORK</span><strong>{name}</strong><span className="template-preview-rule" /><small>{description}</small><span className="template-preview-project">01 &nbsp; {demo?.replaceAll('-', ' ') || 'Portfolio story'} <b>↗</b></span>
      </Link>
      <div className="template-card-caption"><div><h3>{name}</h3><p>{description}</p></div><Link to={`/create/${id}?type=${portfolioType}&demo=${demo}`} aria-label={`Use ${name}`}>↗</Link></div>
    </article>
  );
};

export default TemplateCard;
