// components/DropCanvas.jsx
import { useDroppable } from "@dnd-kit/core";

const DropCanvas = () => {
  const { setNodeRef, isOver } = useDroppable({
    id: "canvas",
  });

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[400px] rounded-xl border-2 ${
        isOver ? "border-primary bg-muted/10" : "border-dashed border-border"
      } transition-all duration-200 p-4`}
    >
      <p className="text-muted text-center mt-20">
        Drop components here to build your layout
      </p>
    </div>
  );
};

export default DropCanvas;
