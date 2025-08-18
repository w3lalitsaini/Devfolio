import React from "react";
import { DndContext } from "@dnd-kit/core";
import DragEditor from "../templates/DragEditor";

const CreatePortfolio = () => {
  return (
    <DndContext>
      <DragEditor/>
    </DndContext>
  );
};

export default CreatePortfolio;
