import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
// ?optag åbner siden, hvor de somaliske sætninger bliver indtalt.
const studio = process.env.EXPO_PUBLIC_DIALOG_DEMO === '1' && typeof window !== 'undefined' && window.location?.search === '?optag';
registerRootComponent(studio ? require('./dialog/Studio').default : process.env.EXPO_PUBLIC_DIALOG_DEMO === '1' ? require('./dialog/Dialog').default : App);
