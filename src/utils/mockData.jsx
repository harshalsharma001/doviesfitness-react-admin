import { FiBell, FiLifeBuoy } from "react-icons/fi";
import { BiHomeAlt } from "react-icons/bi";
import { LuAirplay } from "react-icons/lu";
import { FiHash } from "react-icons/fi";
import { CiApple } from "react-icons/ci";
import { FiSettings } from "react-icons/fi";
import { FiUser } from "react-icons/fi";
import { ROUTES } from "./constants";

export const sidebarOptions = [
  {
    label: "Dashboard",
    icon: <FiLifeBuoy />,
    link: ROUTES.DASHBOARD,
  },
  {
    label: "News feed",
    // suffix: 6,
    children: [
      { label: "Create New Feed", link: ROUTES.NEW_FEED },
      { label: "News feed", link: ROUTES.NEWS_FEED },
    ],
    icon: <BiHomeAlt />,
  },
  {
    label: "Exercise",
    children: [
      { label: "Create New Exercise", link: ROUTES.EXERCISE_ADD },
      { label: "Exercise Library", link: ROUTES.EXERCISE_LIBRARY },
      {
        label: "Quick View Exercise Library",
        link: ROUTES.QUICK_VIEW_EXERCISE_LIBRARY,
      },
      { label: "Exercise Category", link: ROUTES.EXERCISE_CATEGORY },
    ],
    icon: <i className="flaticon-gym-2"></i>,
  },
  {
    label: "Workouts",
    children: [
      { label: "Create New Workout", link: ROUTES.WORKOUT_ADD },
      { label: "Workouts" },
      { label: "Workout collections" },
    ],
    icon: <i className="flaticon-gym"></i>,
  },
  {
    label: "Workout Plan",
    children: [
      { label: "Create New Workout Plan" },
      { label: "All Workout Plan" },
    ],
    icon: <i className="flaticon-weekly"></i>,
  },
  {
    label: "Diet Plan",
    children: [
      { label: "Create New Diet Plan", link: ROUTES.ADD_DIET_PLAN },
      { label: "Diet Plans", link: ROUTES.DIET_PLANS },
      { label: "Diet Plan Category", link: ROUTES.DIET_PLAN },
    ],
    icon: <CiApple />,
  },
  {
    label: "Stream",
    children: [
      { label: "Video Title List", link: ROUTES.STREAM_VIDEO_TITLE },
      { label: "Other Media Title List", link: ROUTES.STREAM_MEDIA_TITLE },
      { label: "New Tags", link: ROUTES.STREAM_NEW_TAGS },
      { label: "Video Category", link: ROUTES.STREAM_VIDEO_CATEGORY },
      { label: "Add Video", link: ROUTES.STREAM_ADD_VIDEO },
      { label: "Create Stream" },
      { label: "Stream List" },
      { label: "Stream Collection", link: ROUTES.STREAM_COLLECTION },
      { label: "Search Tags", link: ROUTES.STREAM_SEARCH_TAGS },
      { label: "Other PDF", link: ROUTES.STREAM_OTHER_PDF },
    ],
    icon: <LuAirplay />,
  },
  {
    label: "Masters",
    children: [
      { label: "Equipment Master", link: ROUTES.EQUIPMENT_MASTER },
      { label: "Bodypart Master", link: ROUTES.BODYPARTS_MASTER },
      { label: "Tag Master", link: ROUTES.MASTERS_TAGS },
      { label: "Goodfor Master", link: ROUTES.MASTERS_GOODFOR },
      { label: "Created By", link: ROUTES.MASTERS_GUESTS },
      { label: "Sliders", link: ROUTES.MASTERS_SLIDERS },
    ],
    icon: <FiHash />,
  },
  {
    label: "Subscription",
    children: [
      { label: "App Subscription" },
      { label: "Website Subscription" },
    ],
    icon: <i className="flaticon-bill"></i>,
  },
  {
    label: "Users",
    children: [
      { label: "User List", link: ROUTES.USERS },
      { label: "Delete Users List" },
    ],
    icon: <FiUser />,
  },
  {
    label: "Notification",
    children: [{ label: "Send Notification" }, { label: "Notification List" }],
    icon: <FiBell />,
  },
  {
    label: "Settings",
    children: [
      { label: "Static Pages" },
      { label: "FAQs" },
      { label: "Appearance" },
      { label: "Packages Overview" },
    ],
    icon: <FiSettings />,
  },
];
