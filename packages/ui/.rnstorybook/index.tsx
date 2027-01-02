import AsyncStorage from '@react-native-async-storage/async-storage';
import { registerRootComponent } from 'expo';

// Keep this import first: it installs polyfills the other Storybook packages need.
import { view } from './storybook.requires';

import './global.css';

const StorybookUI = view.getStorybookUI({
  storage: { getItem: AsyncStorage.getItem, setItem: AsyncStorage.setItem },
});

registerRootComponent(StorybookUI);
