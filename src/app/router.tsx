import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "@components/auth/ProtectedRoute.jsx";
import { Spinner } from "@shared/ui/atoms/feedback";
import { HomePage } from "@pages/home.page";
import { InfoPage } from "@pages/info.page";
import { LoginPage } from "@pages/Login.jsx";
import { NotFoundPage } from "@pages/not-found.page";
import { ProfilePage } from "@pages/Profile.jsx";
import { SignUpPage } from "@pages/SignUp.jsx";
import { DeepDiveListPage } from "@pages/deep-dive-list.page";
import { PerformanceAnalyzerPage } from "@pages/performance-analyzer.page";
import { ConsultationPage } from "@pages/consultation.page";
import { ElementsPage } from "@pages/elements.page";

// BlockNote is heavy and only used here — keep it out of the main bundle.
const DeepDivePage = lazy(() =>
  import("@pages/deep-dive.page").then((module) => ({
    default: module.DeepDivePage,
  })),
);

// Admin authoring surface — loads the BlockNote editor lazily.
const DeepDiveEditorPage = lazy(() =>
  import("@pages/deep-dive-editor.page").then((module) => ({
    default: module.DeepDiveEditorPage,
  })),
);

// Admin index also pulls BlockNote (add-content form) — keep it lazy.
const DeepDiveAdminPage = lazy(() =>
  import("@pages/deep-dive-admin.page").then((module) => ({
    default: module.DeepDiveAdminPage,
  })),
);

function DeepDiveFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Spinner size="lg" />
    </div>
  );
}

const ElementDetailPage = lazy(() =>
  import("@pages/element-detail.page").then((module) => ({
    default: module.ElementDetailPage,
  })),
);

const ElementsFavoritesPage = lazy(() =>
  import("@pages/elements-favorites.page").then((module) => ({
    default: module.ElementsFavoritesPage,
  })),
);

const ElementsAdminPage = lazy(() =>
  import("@pages/elements-admin.page").then((module) => ({
    default: module.ElementsAdminPage,
  })),
);

const ElementEditorPage = lazy(() =>
  import("@pages/element-editor.page").then((module) => ({
    default: module.ElementEditorPage,
  })),
);
export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/deep-dive" element={<DeepDiveListPage />} />
      <Route path="/elements" element={<ElementsPage />} />
      <Route
        path="/elements/:slug"
        element={
          <Suspense fallback={<DeepDiveFallback />}>
            <ElementDetailPage />
          </Suspense>
        }
      />
      <Route
        path="/performance-analyzer"
        element={<PerformanceAnalyzerPage />}
      />
      <Route path="/consultation" element={<ConsultationPage />} />
      <Route
        path="/deep-dive/:seriesSlug"
        element={
          <Suspense fallback={<DeepDiveFallback />}>
            <DeepDivePage />
          </Suspense>
        }
      />
      <Route
        path="/deep-dive/:seriesSlug/:episodeSlug"
        element={
          <Suspense fallback={<DeepDiveFallback />}>
            <DeepDivePage />
          </Suspense>
        }
      />
      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<ProfilePage />} />
        <Route
          path="/elements/favorites"
          element={
            <Suspense fallback={<DeepDiveFallback />}>
              <ElementsFavoritesPage />
            </Suspense>
          }
        />
        <Route
          path="/elements/admin"
          element={
            <Suspense fallback={<DeepDiveFallback />}>
              <ElementsAdminPage />
            </Suspense>
          }
        />
        <Route
          path="/elements/admin/new"
          element={
            <Suspense fallback={<DeepDiveFallback />}>
              <ElementEditorPage />
            </Suspense>
          }
        />
        <Route
          path="/elements/admin/:slug/edit"
          element={
            <Suspense fallback={<DeepDiveFallback />}>
              <ElementEditorPage />
            </Suspense>
          }
        />
        <Route
          path="/deep-dive/admin"
          element={
            <Suspense fallback={<DeepDiveFallback />}>
              <DeepDiveAdminPage />
            </Suspense>
          }
        />
        <Route
          path="/deep-dive/admin/sections/:sectionId"
          element={
            <Suspense fallback={<DeepDiveFallback />}>
              <DeepDiveEditorPage />
            </Suspense>
          }
        />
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
      {/* <Route path="/signup" element={<SignUpPage />} /> */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
