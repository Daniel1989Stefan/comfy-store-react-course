// import { StrictMode } from "react";
///////////////////////
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App.jsx";

// import "react-toastify/dist/ReactToastify.css";
// import "./index.css";
// import { ToastContainer } from "react-toastify";
// import { store } from "./store.js";
// import { Provider } from "react-redux";
/////////////////////
// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App.jsx";
// import "react-toastify/dist/ReactToastify.css";
// // order
// import "./index.css";

// import { ToastContainer } from "react-toastify";
// import { store } from "./store";
// import { Provider } from "react-redux";
/////////////////////////////////////
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// import "react-toastify/dist/ReactToastify.css";
import "./index.css";

// import { ToastContainer } from "react-toastify";
import { store } from "./store";
import { Provider } from "react-redux";
//////////////////////////////////
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
    {/* <ToastContainer position="top-center" /> */}
    {/* Toastify da eroare in acest proiect */}
  </Provider>,
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  // <App />,
);
