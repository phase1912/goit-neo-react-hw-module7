import {createSelector, createSlice} from "@reduxjs/toolkit";
import {addContact, deleteContact, fetchContacts} from "./contactsOps.js";
import {selectNameFilter} from "./filtersSlice.js";

const slice = createSlice({
    name: "contacts",
    initialState: {
        items: [],
        loading: false,
        error: null
    },
    extraReducers: builder =>
        builder
            .addCase(fetchContacts.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchContacts.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.items = action.payload;
            })
            .addCase(fetchContacts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            }).addCase(addContact.rejected, (state, action) => {
                state.error = action.payload;
                state.loading = false;
            }).addCase(addContact.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.items.push(action.payload);
            }).addCase(addContact.pending, state => {
                state.loading = false;
                state.error = null;
            }).addCase(deleteContact.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                console.log(action.payload);
                state.items = state.items.filter(item => item.id !== action.payload.id);
            }).addCase(deleteContact.pending, state => {
                state.loading = false;
                state.error = null;
            }).addCase(deleteContact.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            }),
});

export default slice.reducer;

export const selectContacts = state => state.contacts.items;

export const selectLoading = state => state.contacts.loading;

export const selectError = state => state.contacts.error;

export const selectFilteredContacts = createSelector(
    [selectContacts, selectNameFilter], (contacts, filter) => {
        return contacts.filter(x => x.name.toLowerCase().includes(filter.toLowerCase()));
    });