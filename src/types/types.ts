//Define the types for a group and the items

//shopping List type
export interface Group{
   
    groupId: number;
    groupName: string;
    items:  Item[];
}
// items types under one shopping list
export interface Item {
    itemId: number;
    name: string;
    quantity : number ;
    purchased: boolean;

}
export interface Feedback{
    feedbackType : "success" | "error" | "loading";
    message : string;
}

export interface ShoppingState {
    groups: Group[],
    status : Feedback| null,
    hydrated: Boolean;
    
}