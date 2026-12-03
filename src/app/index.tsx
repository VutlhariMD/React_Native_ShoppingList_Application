import { View, TextInput, Button, FlatList, Text, StyleSheet, SafeAreaView, Pressable } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
//react-redux gives you  a
import { useState } from 'react';
import { addItem, editItem, deleteItem, togglePurchased, clearStatus } from '../store/shoppingSlice';
import type { RootState } from '../store/store';
import { Checkbox } from "expo-checkbox"
import AddItemModal from '@/components/AddItemModal';

export default function HomeScreen() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.shopping.items);
  const status = useSelector((state: RootState) => state.shopping.status);

   const [visible, setVisible] = useState(false);

    const handleAddItem = (name: string, quantity: number) => {
    dispatch(addItem(name, quantity));
  };

   return (
    <SafeAreaView>
      <View>
          <Text>Shopping List</Text>
         <Pressable

         onPress={()=>setVisible(true)}
         >
          <Text>+ Add Item</Text>
         </Pressable>
      </View>

      {status && (
        <Pressable
         onPress={()=> dispatch(clearStatus())} >
          <Text>{status.message}</Text>
        </Pressable>
      )}
   
    <FlatList
      data={items}
      keyExtractor={(item)=> item.id.toString()}
      ListEmptyComponent={<Text>Here there must be a picture as an empty state</Text>}
      renderItem={({item})=>
      <View>
        <Checkbox/>
        <Text>

         {item.name}
        </Text>
        <Text>{item.quantity}</Text>
        <Pressable onPress={()=>dispatch(deleteItem(String(item.id)))}>
          <Text>Delete</Text>
        </Pressable>
      </View>
      }
    />
       <AddItemModal
       visible={visible}
       onClose={() => setVisible(false)}
       onSubmit={handleAddItem}
       />






    </SafeAreaView>

   )
  


















}