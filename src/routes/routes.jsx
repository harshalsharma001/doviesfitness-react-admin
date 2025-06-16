// Routes.js

import { Navigate } from "react-router-dom";
import Login from "@/pages/components/login/Login";
import { ROUTES } from "../utils/constants";
import Dashboard from "@/pages/components/dashboard/Dashboard";
import AddFeed from "@/pages/components/newsFeed/AddFeed";
import NewsFeed from "@/pages/components/newsFeed/NewsFeed";
import Layout from "@/pages/layout/Layout";
import AddExercise from "@/pages/components/exercise/AddExercise";
import NotFoundPage from "@/pages/components/notFound/NotFoundPage";
import NewsFeedDetail from "@/pages/components/newsFeed/NewsFeedDetail";
import EditProfile from "@/pages/components/profile/EditProfile";
import ExerciseCategory from "@/pages/components/exercise/ExerciseCategory";
import AddWorkout from "@/pages/components/Workouts/AddWorkout";
import PrivateRoute from "./wrapper/PrivateRoute";
import PublicRoute from "./wrapper/PublicRoute";
import ExerciseLibrary from "@/pages/components/exercise/ExerciseLibrary";
import EditExerciseLibrary from "@/pages/components/exercise/EditExerciseLibrary";
import QuickViewExerciseLibrary from "@/pages/components/exercise/QuickViewExerciseLibrary";
import Guests from "@/pages/components/masters/createdBy/Guests";
import Tags from "@/pages/components/masters/tags/Tags";
import GoodFor from "@/pages/components/masters/goodFor/GoodFor";
import Sliders from "@/pages/components/masters/sliders/Sliders";
import EquipmentMaster from "@/pages/components/masters/equipmentMaster/EquipmentMaster";
import BodyPartsMaster from "@/pages/components/masters/bodyPartMaster/BodyPartMaster";
import NewDietPlan from "@/pages/components/dietPlan/NewDietPlan";
import DietPlanCategory from "@/pages/components/dietPlan/DietPlanCategory";
import DietPlans from "@/pages/components/dietPlan/DietPlans";
import VideoTitle from "@/pages/components/stream/videoTitle/VideoTitle";

const routes = [
  {
    path: ROUTES.HOME,
    element: <Navigate to={ROUTES.LOGIN} replace />,
  },
  {
    path: ROUTES.DASHBOARD,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.LOGIN,
    children: [
      {
        index: true,
        element: (
          <PublicRoute>
            <Login />
          </PublicRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.PROFILE,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <EditProfile />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.NEW_FEED,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <AddFeed />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.NEWS_FEED,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <NewsFeed />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.NEWS_FEED_DETAIL,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <NewsFeedDetail />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.EXERCISE_ADD,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <AddExercise />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.EXERCISE_CATEGORY,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <ExerciseCategory />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.EXERCISE_LIBRARY,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <ExerciseLibrary />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.EDIT_EXERCISE_LIBRARY,
    element: <Layout />,
    children: [
      {
        index: true,
        element: <EditExerciseLibrary />,
      },
    ],
  },
  {
    path: ROUTES.WORKOUT_ADD,
    element: <Layout />,
    children: [
      {
        index: true,
        element: <AddWorkout />,
      },
    ],
  },
  {
    path: ROUTES.QUICK_VIEW_EXERCISE_LIBRARY,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <QuickViewExerciseLibrary />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.MASTERS_GUESTS,

    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <Guests />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.EQUIPMENT_MASTER,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <EquipmentMaster />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.MASTERS_GOODFOR,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <GoodFor />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.MASTERS_TAGS,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <Tags />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.MASTERS_SLIDERS,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <Sliders />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.BODYPARTS_MASTER,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <BodyPartsMaster />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.ADD_DIET_PLAN,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <NewDietPlan />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.DIET_PLAN,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <DietPlanCategory />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.DIET_PLANS,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <DietPlans />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: ROUTES.STREAM_VIDEO_TITLE,
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <VideoTitle />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
];

export default routes;
