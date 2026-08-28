import { Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "@components/auth/ProtectedRoute.jsx";
import { HomePage } from "@pages/home.page";
import { InfoPage } from "@pages/info.page";
import { LoginPage } from "@pages/Login.jsx";
import { NotFoundPage } from "@pages/not-found.page";
import { ProfilePage } from "@pages/Profile.jsx";
import { SignUpPage } from "@pages/SignUp.jsx";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<ProfilePage />} />
        <Route
          path="/community"
          element={
            <InfoPage
              description="Join the community space to share wins, ask questions, and level up with other developers."
              noindex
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
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
