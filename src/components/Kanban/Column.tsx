import { useDispatch } from "react-redux";
import { useDrop } from "react-dnd";
import { CARD_TYPE } from "../../dnd/dndTypes";
import { addCard, moveCard } from "../../features/kanban/kanbanSlice";
import Card from "./Card";
import { useState } from "react";
import Modal from "../../components/Modal";

export default function Column({ column }: { column: any }) {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);


    const handleAddCard = (title: string) => {
        dispatch(addCard({ columnId: column.id, title }));
      };
  
    const [, dropRef] = useDrop({
      accept: CARD_TYPE,
      drop: (item: any) => {
        if (item.columnId !== column.id) {
          dispatch(
            moveCard({
              fromColumn: item.columnId,
              toColumn: column.id,
              cardId: item.id
            })
          );
        }
      }
    });
  
    return (
      <div ref={dropRef} className={`column ${column.id}`}>
        <div className="column-header">
          <p>
          <span>{column.title}</span>
          <span className="count">{column.cards.length}</span>
          </p>
          <button className="add-card" onClick={() => setOpen(true)}>
        +
      </button>
        </div>
  
  <div style={{width:"130px", margin:"10px"}}>
        <button className="add-card" onClick={() => setOpen(true)}>
        + Add Card
      </button>
      </div>
  
      <div className="card-list">
  {column.cards.length === 0 ? (
    <div className="empty-state">
      No cards
    </div>
  ) : (
    column.cards.map((card: any) => (
      <Card key={card.id} card={card} columnId={column.id} />
    ))
  )}
</div>



        <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={handleAddCard}
      />
      </div>
    );
  }
  
