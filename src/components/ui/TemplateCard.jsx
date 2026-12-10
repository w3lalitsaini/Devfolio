import React from "react";
import { Link } from "react-router-dom";

const TemplateCard = ({ id, name, thumbnail, portfolioType = 'website' }) => {
  return (
    <Link to={`/create/${id}?type=${portfolioType}`} className="template-card">
      <img src={thumbnail} alt={`${name} portfolio preview`} />
      <div className="template-card-caption">
        <h3>{name}</h3><span aria-hidden="true">↗</span>
      </div>
    </Link>
  );
};

export default TemplateCard;
