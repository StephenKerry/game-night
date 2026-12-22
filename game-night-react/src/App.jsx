import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import Header from "./components/SiteHeader";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import GamesPage from "./pages/gamesPage";
import EditGamePage from "./pages/editGamePage";
import StartPage from "./pages/startPage";
import ProfilePage from "./pages/profilePage";
import AuthContextProvider from "./contexts/authContext";
import ProtectedRoutes from "./protectedRoutes";
import './App.css';

const App = () => {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <Header />
        <Routes>
          <Route path="/" element={< StartPage />} />
          <Route path="/login" element={< LoginPage />} />
          <Route path="/signup" element={< SignupPage />} />
          <Route path="/profile" element={< ProfilePage />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/games" element={< GamesPage />} />
            <Route path="/games/:id/edit" element={< EditGamePage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthContextProvider>
    </BrowserRouter>
  );
};

export default App;