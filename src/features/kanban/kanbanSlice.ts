import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

const initialState: any[] = [
  {
    id: "todo",
    title: "Todo",
    cards: []
  },
  {
    id: "in-progress",
    title: "In Progress",
    cards: []
  },
  {
    id: "done",
    title: "Done",
    cards: []
  }
];

const kanbanSlice = createSlice({
  name: "kanban",
  initialState,
  reducers: {
    addCard(
      state,
      action: PayloadAction<{ columnId: string; title: string }>
    ) {
      const column = state.find(c => c.id === action.payload.columnId);
      column?.cards.push({
        id: crypto.randomUUID(),
        title: action.payload.title
      });
    },

    deleteCard(
      state,
      action: PayloadAction<{ columnId: string; cardId: string }>
    ) {
      const column = state.find(c => c.id === action.payload.columnId);
      if (!column) return;
      column.cards = column.cards.filter(c => c.id !== action.payload.cardId);
    },

    editCard(
      state,
      action: PayloadAction<{ columnId: string; cardId: string; title: string }>
    ) {
      const column = state.find(c => c.id === action.payload.columnId);
      const card = column?.cards.find(c => c.id === action.payload.cardId);
      if (card) card.title = action.payload.title;
    },

    moveCard(
      state,
      action: PayloadAction<{
        fromColumn: string;
        toColumn: string;
        cardId: string;
      }>
    ) {
      const from = state.find(c => c.id === action.payload.fromColumn);
      const to = state.find(c => c.id === action.payload.toColumn);
      if (!from || !to) return;

      const cardIndex = from.cards.findIndex(c => c.id === action.payload.cardId);
      const [card] = from.cards.splice(cardIndex, 1);
      to.cards.push(card);
    }
  }
});

export const { addCard, deleteCard, editCard, moveCard } = kanbanSlice.actions;
export default kanbanSlice.reducer;
