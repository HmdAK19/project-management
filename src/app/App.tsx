import { BrowserRouter } from "react-router-dom";

import { AppMetadata } from "./metadata";
import { AppRoutes } from "./routes";

function App() {
  return (
    <BrowserRouter>
      <AppMetadata />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
