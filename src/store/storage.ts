/*

import AsyncStorage from '@react-native-async-storage/async-storage';
import type {Item} from './shoppingSlice';




const KEY= 'shopping-items';
//Get the items from AsyncStorage

export async function getItems(): Promise<Item[]> {
    const  data = await AsyncStorage.getItem(KEY);
     if (data){

        
    const items : Item[] =  JSON.parse(data) ; // This takes a string and turns it into a real javascript value. In this case, it turns the string into an array of items.
       return items;
    }
     else{
        return []; // this returns an empty array
     }   

}
export async function saveItems(items: Item[]) {
    await AsyncStorage.setItem(KEY, JSON.stringify(items));// Json.stringify  converts the 
    
}




*/