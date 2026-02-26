export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  NEWS_FEED: "/newsFeed",
  EXERCISE_ADD: "/exercise/addexercise",
  NEW_FEED: "/newsfeed-addfeed",
  NEWS_FEED_DETAIL: "/newsfeed/newsfeed-detail/:id",
  EXERCISE_LIBRARY: "/exercise/library",
  EDIT_EXERCISE_LIBRARY: "/exercise/editexerciselibrary/:index",
  EXERCISE_QUICK_VIEW: "/exercise/quick-view",
  EXERCISE_CATEGORY: "/exercise/category",
  WORKOUT_ADD: "/workout/addworkout",
  QUICK_VIEW_EXERCISE_LIBRARY: "/exercise/quickview-exercise-library",
  MASTERS_GUESTS: "/masters/guests",
  MASTERS_TAGS: "/masters/tags",
  MASTERS_GOODFOR: "/masters/goodfor",
  MASTERS_SLIDERS: "/masters/sliders",
  EQUIPMENT_MASTER: "/masters/equipmentmaster",
  BODYPARTS_MASTER: "/masters/bodypartsmaster",
  DIET_PLAN: "/dietPlan",
  DIET_PLANS: "/dietPlans",
  ADD_DIET_PLAN: "/addDietPlan",
  STREAM_VIDEO_TITLE: "/stream/videoTitleList",
  STREAM_MEDIA_TITLE: "/stream/mediaTitleList",
  STREAM_NEW_TAGS: "/stream/streamTags",
  STREAM_VIDEO_CATEGORY: "/stream/videoCategory",
  STREAM_VIDEO_CATEGORY_DETAIL: "/stream/videoCategoryDetail",
  STREAM_ADD_VIDEO: "/stream/addVideo",
  STREAM_OTHER_PDF: "/stream/otherPdf",
  STREAM_ADD_PDF: "/stream/otherPdf/add",
  STREAM_SEARCH_TAGS: "/stream/searchTags",
  STREAM_COLLECTION: "/stream/streamCollection",
  ADD_STREAM_COLLECTION: "/stream/streamCollection/add",
  USERS: "/users",
  ADD_USERS: "/users/addUser",
};

export const cleanInputSpaces = (e) => {
  let value = e.target.value;

  // Remove leading spaces
  value = value.replace(/^\s+/, "");

  // Replace multiple consecutive spaces with a single space
  value = value.replace(/\s{2,}/g, " ");

  e.target.value = value;
};
