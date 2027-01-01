import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ProfilePage } from "./pages/profile";
import Course from "./components/coursesBlock/Course";
import { Exit } from "./pages/exit";
import { PageLayout } from "./pages/pageLayout";
import { Workouts } from "./pages/workouts";
import { useModal } from "./context/modalContext";
import { constRoutes } from "./lib/paths";
import { LogInPage } from "./components/auth/loginPage/LogInPage";
import { RegistrationPage } from "./components/auth/registrationPage/RegistrationPage";
import HomePage from "./pages/homePage";
import { useEffect } from "react";
import { PopExit } from "./components/pops/PopExit";
import { ProtectedRoute } from "./ProtectedRoute";
import { useSelector } from "react-redux";
import { RootState } from "./store/store";
import ScrollToTop from "./customHooks/ScrollToTop";
import PopProgress from "./components/pops/PopProgress"; // Import PopProgress
import { PopProgressConfirm } from "./components/pops/PopProgressConfirm";

export const AppRoutes: React.FC = () => {
  const location = useLocation();
  const state = location.state as { backgroundLocation?: Location };
  const { modalState, openModal, closeModal, setCurrentPath, currentPath } =
    useModal();
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  useEffect(() => {
    if (location.pathname !== currentPath) {
      setCurrentPath(location.pathname);

      switch (location.pathname) {
        case constRoutes.LOGIN:
          openModal("login");
          break;
        case constRoutes.REGISTRATION:
          openModal("register");
          break;
        case constRoutes.EXIT:
          openModal("exit");
          break;
        default:
          closeModal();
          break;
      }
    }
  }, [location.pathname, currentPath, openModal, closeModal, setCurrentPath]);

  return (
    <>
      <ScrollToTop />
      <Routes location={state?.backgroundLocation || location}>
        <Route element={<PageLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path={constRoutes.COURSE + "/:id"} element={<Course />} />
          <Route
            path={`${constRoutes.WORKOUTS}/:courseId/:workoutId`}
            element={<Workouts />}
          />

          <Route
            path="/*"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Routes>
                  <Route path={constRoutes.PROFILE} element={<ProfilePage />} />
                  <Route
                    path={constRoutes.SELECT_WORKOUTS}
                    element={<Navigate to={constRoutes.PROFILE} replace />}
                  />
                  <Route path={constRoutes.EXIT} element={<Exit />} />
                </Routes>
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
      {modalState === "login" && (
        <LogInPage
          switchToRegister={() => {
            openModal("register");
          }}
        />
      )}
      {modalState === "register" && (
        <RegistrationPage
          switchToLogin={() => {
            openModal("login");
          }}
        />
      )}

      {modalState === "exit" && <PopExit closeModal={closeModal} />}
      {modalState === "progress_update" && <PopProgress />}
      {modalState === "progress_success" && <PopProgressConfirm />}
    </>
  );
};
