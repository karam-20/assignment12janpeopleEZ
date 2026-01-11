import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import Column from "./Column";
import "../../styles/kanban.css";

export default function KanbanBoard() {
  const columns = useSelector((state: RootState) => state.kanban);

  return (
    <div className="board-wrapper">
      <div className="board">
        {columns.map((column) => (
          <Column key={column.id} column={column} />
        ))}
      </div>
    </div>
  );
}
