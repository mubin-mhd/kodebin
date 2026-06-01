import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "@components/auth/ProtectedRoute.jsx";
import { DashboardPage } from "@pages/dashboard.page";
import { HomePage } from "@pages/home.page";
import { InfoPage } from "@pages/info.page";
import { LoginPage } from "@pages/Login.jsx";
import { NotFoundPage } from "@pages/not-found.page";
import { ProfilePage } from "@pages/Profile.jsx";
import { SignUpPage } from "@pages/SignUp.jsx";
import { PlaylistPage } from "../pages/playlist.page";
import { PlaylistDetailPage } from "../pages/playlist-detail.page";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/playlist" element={<PlaylistPage />} />
        <Route path="/playlist/:playlistId" element={<PlaylistDetailPage />} />
        <Route path="/courses" element={<DashboardPage />} />
        <Route path="/dashboard" element={<Navigate to="/courses" replace />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route
          path="/community"
          element={
            <InfoPage
              description="Join the community space to share wins, ask questions, and level up with other developers."
              title="Community"
            />
          }
        />
      </Route>
      <Route
        path="/youtube"
        element={
          <InfoPage
            description="Watch our latest tutorials, livestreams, and deep dives on the official channel."
            title="YouTube Channel"
          />
        }
      />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/all-courses" element={<Navigate to="/courses" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
