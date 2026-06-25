import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProvincePage from "./pages/ProvincePage";
import Detail from "./pages/Detail";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Favorite from "./pages/Favorite";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/provinsi/:slug"
          element={<ProvincePage />}
        />

        <Route
          path="/makanan/:id"
          element={<Detail />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

        <Route
          path="/favorite"
          element={<Favorite />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;