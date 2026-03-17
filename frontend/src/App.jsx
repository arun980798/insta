import { useState } from "react";
import { RouterProvider } from "react-router";
import { router } from "./app.routes.jsx";
import "./feature/shared/global.scss";
import { AuthProvider } from "./feature/auth/auth.context.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </>
  );
}

export default App;
