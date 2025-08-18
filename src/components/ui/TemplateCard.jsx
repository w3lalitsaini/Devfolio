import React from "react";
import { useNavigate } from "react-router-dom";

const TemplateCard = ({ id, name, thumbnail }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/create/${id}`)}
      className="cursor-pointer border rounded-lg overflow-hidden hover:shadow-xl transition"
    >
      <img src={thumbnail} alt={name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white">{name}</h3>
      </div>
    </div>
  );
};

export default TemplateCard;
