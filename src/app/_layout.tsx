/*import { Stack } from 'expo-router';
import { Provider, useSelector } from 'react-redux';
import { store } from '../store/store';
import { getItems, saveItems } from '@/store/storage';
import { useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { useEffect } from 'react';

function Persistence() {

    const dispatch= useDispatch();
    const {items, hydrated} =useSelector((state: RootState) => state.shopping);

    useEffect(()=>{
     getItems().then((items)=>{
        dispatch({type: 'shopping/hydrate', payload: items});
     });

    },[dispatch])

 useEffect(() => {
    if (hydrated) {
      saveItems(items);
    }
  }, [items, hydrated]);

  return null;
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack  screenOptions={{headerShown: false}} />
    </Provider>
  );
}*/