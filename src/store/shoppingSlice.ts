import type { ShoppingState, Group, Item } from "@/types/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// the initial state of the shopping slice
export const initialState: ShoppingState = {
    groups: [],
    status: null,
    hydrated: false,
};

// a function, so every call makes a NEW id
const generatedId = () => Date.now() + Math.floor(Math.random() * 1000);

// validate a group name
export function validateGroupData(
    state: ShoppingState,
    groupName: string,
    idnumber?: number
): string | null {
    const trimmedName = groupName.trim();
    if (!trimmedName) return "Please enter the name for the group.";

    const duplicate = state.groups.some(
        (g) =>
            g.groupId !== idnumber &&
            g.groupName.toLowerCase() === trimmedName.toLowerCase()
    );
    if (duplicate) {
        return `"${trimmedName}" already exists. Please choose a different group name.`;
    }
    return null;
}

// validate an item (unique only inside its own group)
export function validateItemData(
    name: string,
    quantity: number,
    group: Group,
    newItemId: number
): string | null {
    const trimmedItemName = name.trim();
    if (!trimmedItemName) return "Please enter the name of the item.";

    if (!Number.isInteger(quantity) || quantity < 1) {
        return "Quantity must be a whole number of at least 1.";
    }

    const duplicate = group.items.some(
        (item) =>
            item.itemId !== newItemId &&
            item.name.toLowerCase() === trimmedItemName.toLowerCase()
    );
    if (duplicate) return `"${trimmedItemName}" is already in this group.`;
    return null;
}

const slice = createSlice({
    name: "shopping",
    initialState,
    reducers: {
        // load the saved groups into the store
        hydrate(state, action: PayloadAction<Group[]>) {
            state.groups = action.payload;
            state.hydrated = true;
        },

        // ---------- Groups ----------
        addGroup: {
            reducer(state, action: PayloadAction<Group>) {
                const error = validateGroupData(state, action.payload.groupName);
                if (error) {
                    state.status = { feedbackType: "error", message: error };
                    return;
                }
                const name = action.payload.groupName.trim();
                state.groups.push({ ...action.payload, groupName: name });
                state.status = {
                    feedbackType: "success",
                    message: `"${name}" has been added successfully.`,
                };
            },
            prepare(name: string) {
                const group: Group = {
                    groupId: generatedId(),
                    groupName: name,
                    items: [],
                };
                return { payload: group };
            },
        },

        deleteGroup(state, action: PayloadAction<number>) {
            const group = state.groups.find((g) => g.groupId === action.payload);
            if (!group) {
                state.status = { feedbackType: "error", message: "Group not found." };
                return;
            }
            state.groups = state.groups.filter((g) => g.groupId !== action.payload);
            state.status = {
                feedbackType: "success",
                message: `"${group.groupName}" has been deleted.`,
            };
        },

        // ---------- Items (every action needs the groupId) ----------
        addItem: {
            reducer(state, action: PayloadAction<{ groupId: number; item: Item }>) {
                const { groupId, item } = action.payload;
                const group = state.groups.find((g) => g.groupId === groupId);
                if (!group) {
                    state.status = { feedbackType: "error", message: "Group not found." };
                    return;
                }
                const error = validateItemData(item.name, item.quantity, group, item.itemId);
                if (error) {
                    state.status = { feedbackType: "error", message: error };
                    return;
                }
                const name = item.name.trim();
                group.items.push({ ...item, name });
                state.status = {
                    feedbackType: "success",
                    message: `"${name}" has been added.`,
                };
            },
            prepare(groupId: number, name: string, quantity: number) {
                const item: Item = {
                    itemId: generatedId(),
                    name,
                    quantity,
                    purchased: false,
                };
                return { payload: { groupId, item } };
            },
        },

        editItem(
            state,
            action: PayloadAction<{
                groupId: number;
                itemId: number;
                name: string;
                quantity: number;
            }>
        ) {
            const { groupId, itemId, name, quantity } = action.payload;
            const group = state.groups.find((g) => g.groupId === groupId);
            if (!group) {
                state.status = { feedbackType: "error", message: "Group not found." };
                return;
            }
            const item = group.items.find((i) => i.itemId === itemId);
            if (!item) {
                state.status = { feedbackType: "error", message: "Item not found." };
                return;
            }
            const error = validateItemData(name, quantity, group, itemId);
            if (error) {
                state.status = { feedbackType: "error", message: error };
                return;
            }
            item.name = name.trim();
            item.quantity = quantity;
            state.status = {
                feedbackType: "success",
                message: `"${item.name}" has been updated.`,
            };
        },

        deleteItem(
            state,
            action: PayloadAction<{ groupId: number; itemId: number }>
        ) {
            const { groupId, itemId } = action.payload;
            const group = state.groups.find((g) => g.groupId === groupId);
            const item = group?.items.find((i) => i.itemId === itemId);
            if (!group || !item) {
                state.status = { feedbackType: "error", message: "Item not found." };
                return;
            }
            group.items = group.items.filter((i) => i.itemId !== itemId);
            state.status = {
                feedbackType: "success",
                message: `"${item.name}" has been deleted.`,
            };
        },

        togglePurchased(
            state,
            action: PayloadAction<{ groupId: number; itemId: number }>
        ) {
            const { groupId, itemId } = action.payload;
            const item = state.groups
                .find((g) => g.groupId === groupId)
                ?.items.find((i) => i.itemId === itemId);
            if (item) item.purchased = !item.purchased;
        },

        clearStatus(state) {
            state.status = null;
        },
    },
});

export const {
    hydrate,
    addGroup,
    deleteGroup,
    addItem,
    editItem,
    deleteItem,
    togglePurchased,
    clearStatus,
} = slice.actions;
export default slice.reducer;