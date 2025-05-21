import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import routes from "./routes/routes";
import { Provider } from "react-redux";
import { persistor, store } from "./redux/store";
import { PersistGate } from "redux-persist/integration/react";
// import "pace-js"; // starts automatically
// import "pace-js/themes/blue/pace-theme-minimal.css"; // or other theme
import GlobalLoader from "./pages/components/common/loader.jsx/GlobalLoader";
// import "toastr/build/toastr.min.css";
// import { configureToastr } from "./utils/toastrConfig";

// configureToastr();

const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GlobalLoader />
        <RouterProvider router={router} />
      </PersistGate>
    </Provider>
  </StrictMode>
);
