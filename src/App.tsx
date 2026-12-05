import { BrowserRouter } from "react-router";
import { AuthProvider } from "./context/auth-context";
import { AppRoutes } from "./routes/app-route";

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
