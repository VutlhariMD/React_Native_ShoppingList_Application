import { createSlice, PayloadAction } from '@reduxjs/toolkit';

//The shapes of the data and the starting state
export interface Item{
    id: number;
    name: string;
    quantity: number;
    purchased   : boolean;
}

export interface Status {
    type : 'success' | 'error' | 'loading';
    message : string;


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
  Date.now().toString(36) + Math.random().toString(36).slice(2, 10);


export function validate(state: ShoppingState,name: string,quantity: number,ignoreId?: number): string | null {

  const trimmed = name.trim();
  if (!trimmed) return 'Pleasae enter a name for the item.';
  if (!Number.isInteger(quantity) || quantity < 1) {
    return 'Quantity must be a whole number of at least 1.';
  }
  const duplicate = state.items.some(
    (i) => i.id !== ignoreId && i.name.toLowerCase() === trimmed.toLowerCase()
  );
  if (duplicate) return `"${trimmed}" is already on the list.`;
  return null;
}

//