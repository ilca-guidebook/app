import "react-native-gesture-handler";

import React from "react";

import rootStore from "./stores/rootStore"
import Main from './main'
import { StoreProvider } from './context'

const store = new rootStore();

export default function App() {
  return (
    <StoreProvider value={store}>
      <Main />
    </StoreProvider>
  );
}
