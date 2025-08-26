import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Contact = {
  userName: string;
  userEmail: string;
  userComment: string;
};

type ContactsState = {
  items: Contact[];
};

const initialState: ContactsState = {
  items: [],
};

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    addContact: (state, action: PayloadAction<Contact>) => {
      state.items.push(action.payload);
    },
    loadContacts: (state, action: PayloadAction<Contact[]>) => {
      state.items = action.payload;
    },
    clearContacts: (state) => {
      state.items = [];
    },
    deleteContact: (state, action: PayloadAction<number>) => {
      state.items.splice(action.payload, 1);
    },
    updateContact: (
      state,
      action: PayloadAction<{ index: number; updated: Contact }>
    ) => {
      state.items[action.payload.index] = action.payload.updated;
    },
  },
});

export const {
  addContact,
  loadContacts,
  clearContacts,
  deleteContact,
  updateContact,
} = contactsSlice.actions;
export default contactsSlice.reducer;
