import { MockContextProvider } from "./context/provider.tsx";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";

import "./index.css";
import "./App.scss";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <MockContextProvider>
      <App />
    </MockContextProvider>
  </Provider>
);