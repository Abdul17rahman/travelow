import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ScrollToHash from "./components/ScrollToHash";

import Landing from "./features/landing/Landing";
import Launch from "./features/landing/Launch";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: (
        <>
          <ScrollToHash />
          <Landing />
        </>
      ),
    },
    {
      path: "/launch",
      element: (
        <>
          <ScrollToHash />
          <Launch />
        </>
      ),
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
