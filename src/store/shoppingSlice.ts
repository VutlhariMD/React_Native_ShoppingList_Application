import type {  ShoppingState, Group} from "@/types/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

//the iniatial state of the ShoppingList
export const initialState:  ShoppingState = {

    groups: [],
    status: null,
    hydrated: false,
}
//Generated  Id 
const generatedId= Date.now()+ Math.floor(Math.random()+10000);

//Validate data.

export function validateGroupData(groupname: string,idnumber: number, state: ShoppingState): string| null{

const trimmedName= groupname.trim();
if(!trimmedName)
    return "Please enter the name for the group"

const duplicate= state.groups.some(
    (g)=>g.groupId !== idnumber && g.groupName.toLowerCase() ===trimmedName.toLocaleLowerCase());

    if(duplicate)
        return `"${trimmedName}" is already exist. Please choose a different group name.` ;
        return null;

}

export function validateItemData(
    name: string,
    quantity: number,
    group: Group,
    newItemId: number
): string | null{
 const trimmedItemName=name.trim();
 if(!trimmedItemName){
    return "Please enter the name of the item."
 }
 if(!Number.isInteger(quantity) || quantity<1){
    return "Quntityt must be a number of at least 1"
 }

 const duplicate= group.items.some(
    (item) => item.itemId !== newItemId && item.name.toLocaleLowerCase() === trimmedItemName.toLocaleLowerCase());
  if(duplicate) return `"${trimmedItemName} is already in the List`
  return null;

}


