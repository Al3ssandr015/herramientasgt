import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "../Pages/home";
import ToolPage from "../Features/tools/ToolPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/:slug"
          element={<ToolPage />}
        />

      </Routes>
    </BrowserRouter>
  );
}