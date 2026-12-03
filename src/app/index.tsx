import { View, TextInput, Button, FlatList, Switch, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
//react-redux gives you  a
import { useState } from 'react';
import { addItem, editItem, deleteItem, togglePurchased, clearStatus } from '../store/shoppingSlice';
import type { RootState } from '../store/store';
import { Checkbox } from "expo-checkbox"

export default function HomeScreen() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.shopping.items);
  const status = useSelector((state: RootState) => state.shopping.status);

  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleAddItem = () => {
    dispatch(addItem(name, parseInt(quantity)));
    setName('');
    setQuantity('1');
  };
  return (
    <SafeAreaView>
    <View>
      
      <TextInput
        placeholder="Item name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Enter the quantity of items"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="number-pad"
      />

      <Button
        title="Add Item"
        onPress={handleAddItem}

      />

      {status && (
        <Text onPress={() => dispatch(clearStatus())}>
          {status.message}
        </Text>
      )}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text>Your list is empty.</Text>}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Checkbox
              value={item.purchased}
              onValueChange={() => dispatch(togglePurchased(String(item.id)))}

            />

            <Text style={{ flex: 1 }}>
              {item.name}
              {item.quantity}
            </Text>
            <Button
              title="Delete"
              onPress={() => {
                dispatch(deleteItem(String(item.id)));
              }}
            />
          </View>
        )}
      />
    </View>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
 container :{
  backgroundColor: '#e7e3d1',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 20,

     }




});