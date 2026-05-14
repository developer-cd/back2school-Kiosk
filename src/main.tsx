
  import React from 'react';
  import { createRoot } from "react-dom/client";
  import { Provider } from 'react-redux';
  import { PersistGate } from 'redux-persist/integration/react';
  import App from "./app/App.tsx";
  import { persistor, store } from './app/store/store';
  import { StripeProvider } from './app/providers/StripeProvider';
  import { ToastContainer } from './app/components/ToastContainer';
  import "./styles/index.css";

  createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <StripeProvider>
          <App />
          <ToastContainer />
        </StripeProvider>
      </PersistGate>
    </Provider>
  );
  