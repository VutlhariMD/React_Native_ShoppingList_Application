import { createSlice, PayloadAction } from '@reduxjs/toolkit';

//The shapes of the data and the starting state
export interface Item {
    id: number;
    name: string;
    quantity: number;
    purchased: boolean;
}

// This is the Shopping List type
export interface ShoppingList{
    id: number;
    name:string;
    items : Item[];

}

export interface Status {
    type: 'success' | 'error' | 'loading';
    message: string;


}
export interface ShoppingState {
    items: Item[];
    status: Status | null;
    hydrated: boolean;

    //Hydrate " filling the empty store with saved data from local storage"
    // indicates whether the state has been hydrated from local storage 
    // what does this  mean? It means that the state has been loaded from local storage and is now available for use in the application.
    //  Keeps your data after the app is closed
    //Redux keeps the state in the memory and that memory is lost when the app is closed, so we need to persist the state in local storage so that it can be reloaded when the app is reopened.
}                //AsyncStorage is used to store the data.
//
export const initialState: ShoppingState = {
    items: [],
    status: null,
    hydrated: false,
};
// create a unique id for each item ? why ? Because RN has no built in way to creaate a unique id for each item we add.
const createId = () =>
    Date.now() + Math.floor(Math.random() * 1000);


export function validateItem(state: ShoppingState, name: string, quantity: number, ignoreId?: number): string | null {

    const trimmed = name.trim();
    if (!trimmed) return 'Please enter a name for the item.';
    if (!Number.isInteger(quantity) || quantity < 1) {
        return 'Quantity must be a whole number of at least 1.';
    }
    const duplicate = state.items.some(
        (i) => i.id !== ignoreId && i.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) return `"${trimmed}" is already on the list.`;
    return null;
}

//create a slice of the store for shopping list

const slice = createSlice({
    name: 'shopping',
    initialState,
    reducers: {
        hydrate(state, action: PayloadAction<Item[]>) {
            state.items = action.payload;
            state.hydrated = true;
        },
        addItem: {
            reducer(state, action: PayloadAction<Item>) {
                const { name, quantity } = action.payload;
                const error = validateItem(state, name, quantity);
                if (error) {
                    state.status = { type: 'error', message: error };
                    return;
                }
                state.items.push({ ...action.payload, name: name.trim() });
                state.status = { type: 'success', message: `Added "${name.trim()}".` };
            },
            prepare(name: string, quantity: number) {
                return {
                    payload: { id: createId(), name, quantity, purchased: false } as Item,
                };
            },
        },
        editItem(
            state,
            action: PayloadAction<{ id: number; name: string; quantity: number }>
        ) {
            const { id, name, quantity } = action.payload;
            const item = state.items.find((i) => i.id === id);
            if (!item) {
                state.status = { type: 'error', message: 'Item not found.' };
                return;
            }
            const error = validateItem(state, name, quantity, id);
            if (error) {
                state.status = { type: 'error', message: error };
                return;
            }
            item.name = name.trim();
            item.quantity = quantity;
            state.status = { type: 'success', message: `Updated "${item.name}".` };
        },
        deleteItem(state, action: PayloadAction<string>) {
            const item = state.items.find((i) => i.id.toString() === action.payload);
            if (!item) {
                state.status = { type: 'error', message: 'Item not found.' };
                return;
            }
            state.items = state.items.filter((i) => i.id.toString() !== action.payload);
            state.status = { type: 'success', message: `Deleted "${item.name}".` };
        },
        togglePurchased(state, action: PayloadAction<string>) {
            const item = state.items.find((i) => i.id.toString() === action.payload);
            if (item) item.purchased = !item.purchased;
        },
        clearStatus(state) {
            state.status = null;
        },
    },
});


export const {
    hydrate,
    addItem,
    editItem,
    deleteItem,
    togglePurchased,
    clearStatus,
} = slice.actions;
export default slice.reducer;