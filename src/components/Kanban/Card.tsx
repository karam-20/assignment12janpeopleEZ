import { useDispatch } from "react-redux";
import { useDrag } from "react-dnd";
import { deleteCard, editCard } from "../../features/kanban/kanbanSlice";
import { CARD_TYPE } from "../../dnd/dndTypes";
import { useState, useRef, useEffect } from "react";

interface CardProps {
  card: {
    id: string;
    title: string;
  };
  columnId: string;
}

export default function Card({ card, columnId }: CardProps) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(card.title);
  const inputRef = useRef<HTMLInputElement>(null);

  const [{ isDragging }, dragRef] = useDrag(() => ({
    type: CARD_TYPE,
    item: {
      id: card.id,
      columnId: columnId,
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const save = () => {
    if (!value.trim()) {
      setValue(card.title);
    } else {
      dispatch(
        editCard({
          columnId,
          cardId: card.id,
          title: value.trim(),
        })
      );
    }
    setIsEditing(false);
  };

  const cancel = () => {
    setValue(card.title);
    setIsEditing(false);
  };

  return (
    <div
      ref={dragRef}
      className="card"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") cancel();
          }}
        />
      ) : (
        <div className={`card-inner ${columnId}`}>
          <p onClick={() => setIsEditing(true)}>{card.title}</p>

          <button
            title="Delete"
            onClick={() =>
              dispatch(deleteCard({ columnId, cardId: card.id }))
            }
            className="delete-btn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
