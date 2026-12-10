import React from "react";
import { Link } from "react-router-dom";

const TemplateCard = ({ id, name, thumbnail }) => {
  const navigate = useNavigate();

  return (
    <Link to={`/create/${id}`} className="block cursor-pointer border rounded-lg overflow-hidden hover:shadow-xl transition">
      <img src={thumbnail} alt={name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white">{name}</h3>
      </div>
    </Link>
  );
};

export default TemplateCard;
