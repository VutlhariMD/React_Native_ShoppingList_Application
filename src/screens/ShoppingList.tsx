import { Button, FlatList, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { addItem } from '../store/shoppingSlice';

export default function ShoppingList() {
    const dispatch = useDispatch();
    const items = useSelector((state: RootState) => state.shopping.items);

    
return(
    <View>
        <Text>Shopping List</Text>
        <Button
        title="Add Item"
         onPress={() => dispatch(addItem(`Test ${items.length + 1}`, 1))}
        />
        <Text>Items(
        {items.filter((item)=>item.purchased).length} / {items.length} purchased)
        </Text>
  
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Text>
            {item.name} (x{item.quantity})
          </Text>
        )}
        ListEmptyComponent={<Text>Your list is empty. Add your first item above.</Text>}
      />
    </View>
  );
}





        
        
        
        
        
        
    






