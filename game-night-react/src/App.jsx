import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import Header from "./components/SiteHeader";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import GamesPage from "./pages/gamesPage";
import EditGamePage from "./pages/editGamePage";
import GameDetailsPage from "./pages/gameDetailsPage";
import TonightPage from "./pages/tonightPage";
import StartPage from "./pages/startPage";
import ProfilePage from "./pages/profilePage";
import AuthContextProvider from "./contexts/authContext";
import TonightContextProvider from "./contexts/tonightContext";
import ProtectedRoutes from "./protectedRoutes";
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 360000,
      refetchInterval: 360000,
      refetchOnWindowFocus: false
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthContextProvider>
          <Header />
          <TonightContextProvider>
            <Routes>
              <Route path="/" element={< StartPage />} />
              <Route path="/login" element={< LoginPage />} />
              <Route path="/signup" element={< SignupPage />} />
              <Route path="/profile" element={< ProfilePage />} />
              <Route element={<ProtectedRoutes />}>
                <Route path="/games" element={< GamesPage />} />
                <Route path="/tonight" element={< TonightPage />} />
                <Route path="/games/:id" element={< GameDetailsPage />} />
                <Route path="/games/:id/edit" element={< EditGamePage />} />
              </Route>
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </TonightContextProvider>
        </AuthContextProvider>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};

export default App;