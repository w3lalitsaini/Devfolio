import { useDraggable } from "@dnd-kit/core";
import { motion } from "framer-motion";

export default function DraggableStatCard({ id, title, value, position = {} }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    position: "absolute",
    ...position,
  };

  return (
    <motion.div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-border border border-primary backdrop-blur-md text-white rounded-lg p-4 w-44 text-sm text-left cursor-grab pointer-events-auto hover:shadow-lg transition"
    >
      <p className="text-xs text-gray-300 mb-1">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </motion.div>
  );
}
