import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { createAppStore } from '../store/store';

const store = createAppStore();

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack />
    </Provider>
  );
}