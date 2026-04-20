import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardPage } from "../pages/dashboard.page";
import { HomePage } from "../pages/home.page";
import { InfoPage } from "../pages/info.page";
import { NotFoundPage } from "../pages/not-found.page";

export function AppRouter() {
	return (
		<Routes>
			<Route path="/" element={<HomePage />} />
			<Route path="/courses" element={<DashboardPage />} />
			<Route
				path="/community"
				element={
					<InfoPage
						description="Join the community space to share wins, ask questions, and level up with other developers."
						title="Community"
					/>
				}
			/>
			<Route
				path="/youtube"
				element={
					<InfoPage
						description="Watch our latest tutorials, livestreams, and deep dives on the official channel."
						title="YouTube Channel"
					/>
				}
			/>
			<Route
				path="/login"
				element={
					<InfoPage
						description="Sign in to continue your progress and access member-only content."
						title="Login"
					/>
				}
			/>
			<Route
				path="/signup"
				element={
					<InfoPage
						description="Create your account to start learning and unlock premium paths."
						title="Sign Up"
					/>
				}
			/>
			<Route path="/all-courses" element={<Navigate to="/courses" replace />} />
			<Route path="*" element={<NotFoundPage />} />
		</Routes>
	);
}
