import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  ROute,
  Navigate,
} from "react-router-dom";
import LoginPage from "./pages/Auth/LoginPage";
import NotfoundPage from "./pages/NotfoundPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import DashboardPage from "./pages/Dashboard.jsx/DashboardPage";
import DocumentListPage from "./pages/Documents/DocumentListPage";
import FlashcardPage from "./pages/Flashcards/FlashcardPage";
import QuizTaskPage from "./pages/Quizzes/QuizTaskPage";
import QuizResultPage from "./pages/Quizzes/QuizResultPage";
import ProfilePage from "./pages/Profile/ProfilePage";
const App = () => {
  const isAuthenticated = false;
  const loading = false;
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading...</p>
      </div>
    );
  }
  // if (!isAuthenticated) {
  //   return <Navigate to="/login" />;
  // }
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/documents" element={<DocumentListPage />} />
          <Route path="/documents/:id" element={<DocumentDetailPage />} />
          <Route path="/documents/:id/flashcards" element={<FlashcardPage />} />
          <Route path="/quizzes" element={<QuizTaskPage />} />
          <Route path="/quizzes/:quizId/results" element={<QuizResultPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        <Route path="*" element={<NotfoundPage />} />
      </Routes>
    </Router>
  );
};
export default App;
