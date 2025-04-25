// Routes.js

import { Navigate } from "react-router-dom";
import Login from "@/pages/components/login/login";
import { ROUTES } from "./constants";
import Dashboard from "@/pages/components/dashboard/dashboard";
import AddFeed from "@/pages/components/newsFeed/addfeed";
import NewsFeed from "@/pages/components/newsFeed/newsfeed";
import Layout from "@/pages/layout/Layout";
import AddExercise from "@/pages/components/exercise/addexercise";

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
        element: <Dashboard />,
      },
    ],
  },
  {
    path: ROUTES.LOGIN,
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },
  {
    path: ROUTES.NEW_FEED,
    element: <Layout />,
    children: [
      {
        index: true,
        element: <AddFeed />,
      },
    ],
  },
  {
    path: ROUTES.NEWS_FEED,
    element: <Layout />,
    children: [
      {
        index: true,
        element: <NewsFeed />,
      },
    ],
  },
  {
    path: ROUTES.EXERCISE_ADD,
    element: <Layout />,
    children: [
      {
        index: true,
        element: <AddExercise />,
      },
    ],
  },
];

export default routes;
