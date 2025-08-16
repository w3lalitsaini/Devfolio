// components/DraggableComponent.jsx
import { motion } from "framer-motion";
import { useDraggable } from "@dnd-kit/core";

const DraggableComponent = ({ id, children }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id,
  });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
  };

  return (
    <motion.div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="cursor-grab active:cursor-grabbing select-none p-2 bg-surface border border-border rounded-xl shadow-md"
    >
      {children}
    </motion.div>
  );
};

export default DraggableComponent;
