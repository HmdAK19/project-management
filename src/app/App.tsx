import { BrowserRouter } from "react-router-dom";

import { AppMetadata } from "@app/metadata";
import { AppRoutes } from "@app/routes";

function App() {
  return (
    <BrowserRouter>
      <AppMetadata />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
