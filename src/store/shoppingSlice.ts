import type {  ShoppingState, } from "@/types/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

//the iniatial state of the ShoppingList
export const initialState:  ShoppingState = {

    groups: [],
    status: null,
    hydrated: false,
}
//Generated 
const generatedId= Date.now()+ Math.floor(Math.random()+10000);

