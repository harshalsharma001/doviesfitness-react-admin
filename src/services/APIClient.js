import {
  ADD_BODYPARTS_MASTER,
  ADD_DIET_CATEGORY,
  ADD_DIET_PLAN,
  ADD_EQUIPMENT_MASTER,
  ADD_EXERCISE_CATEGORY,
  ADD_FEED_CONTENT,
  ADD_GOODFOR_MASTER,
  ADD_GUEST_MASTER,
  ADD_MEDIA_TITLE,
  ADD_OTHER_PDF,
  ADD_SEARCH_TAG,
  ADD_SLIDERS_MASTER,
  ADD_STREAM_TAGS,
  ADD_TAG_MASTER,
  ADD_USER,
  ADD_VIDEO_CATEGORY,
  ADD_VIDEO_STREAM,
  ADD_VIDEO_TITLE,
  ADMIN_LOGIN,
  ADMIN_LOGOUT,
  BODYPARTS_MASTER_LIST,
  CHANGE_PASSWORD,
  CREATE_EXERCISE,
  CREATE_STREAM_COLLECTION,
  DASHBOARD_DETAILS,
  DELETE_BODYPARTS_MASTER,
  DELETE_BY_ADMIN,
  DELETE_DIET_CATEGORY,
  DELETE_DIET_PLAN,
  DELETE_EQUIPMENT_MASTER,
  DELETE_EXERCISE_CATEGORY,
  DELETE_GOODFOR_MASTER,
  DELETE_GUEST_MASTER,
  DELETE_MEDIA_TITLE,
  DELETE_OTHER_PDF,
  DELETE_SEARCH_TAG,
  DELETE_SLIDERS_MASTER,
  DELETE_STREAM_COLLECTION,
  DELETE_STREAM_TAGS,
  DELETE_TAG_MASTER,
  DELETE_USERS,
  DELETE_VIDEO_CATEGORY,
  DELETE_VIDEO_TITLE,
  EDIT_DIET_PLAN,
  EDIT_EXERCISE,
  EDIT_EXERCISE_CATEGORY,
  EDIT_MEDIA_TITLE,
  EDIT_OTHER_PDF,
  EDIT_PROFILE,
  EDIT_SEARCH_TAG,
  EDIT_STREAM_COLLECTION,
  EDIT_STREAM_TAGS,
  EDIT_VIDEO_CATEGORY,
  EDIT_VIDEO_STREAM,
  EDIT_VIDEO_TITLE,
  EQUIPMENT_MASTER_LIST,
  EXPORT_CSV,
  EXPORT_WEB_CSV,
  FETCH_PROFILE,
  GET_ALLOWED_USERS_LIST,
  GET_DIET_CATEGORY,
  GET_DIET_PLAN_LIST,
  GET_EXERCISE_CATEGORY,
  GET_EXERCISE_LIST,
  GET_FEED_CONTENT,
  GET_FEED_DETAILS,
  GET_GOODFOR_MASTER,
  GET_GUEST_MASTER,
  GET_MEDIA_TITLE,
  GET_SEARCH_TAGS,
  GET_SLIDERS_MASTER,
  GET_STREAM_COLLECTIONS,
  GET_STREAM_TAGS,
  GET_SUBSCRIPTION_LIST,
  GET_TAG_MASTER,
  GET_USERS_LIST,
  GET_VIDEO_TITLE,
  OTHER_PDF_LIST,
  UPDATE_BODYPART_MASTER,
  UPDATE_DIET_CATEGORY,
  UPDATE_EQUIPMENT_MASTER,
  UPDATE_FEED_ACTIONS,
  UPDATE_FEED_CONTENT,
  UPDATE_GOODFOR_MASTER,
  UPDATE_GUEST_MASTER,
  UPDATE_PAYPAL,
  UPDATE_TAG_MASTER,
  UPDATE_VISIBILITY,
  VIDEO_CATEGORY_LIST,
} from "./APIEndPoints";
import { deleteMethod, getMethod, postMethod } from "./APIInstance";

//API: Login admin
export const handleAdminLogin = async (data) => {
  try {
    const response = await postMethod(ADMIN_LOGIN, data);
    return response;
  } catch (error) {}
};

//API: Logout admin
export const handleAdminLogout = async (data) => {
  try {
    const response = await deleteMethod(ADMIN_LOGOUT, data);
    return response;
  } catch (error) {}
};

//API: Fetch profile admin
export const handleFetchAdminProfile = async () => {
  try {
    const response = await getMethod(FETCH_PROFILE);
    return response;
  } catch (error) {}
};

//API: Edit profile admin
export const editAdminProfile = async (data) => {
  try {
    const response = await postMethod(EDIT_PROFILE, data);
    return response;
  } catch (error) {}
};

//API: Update paypal id
export const updatePaypalId = async (data) => {
  try {
    const response = await postMethod(UPDATE_PAYPAL, data);
    return response;
  } catch (error) {}
};

//API: Change/update password
export const updatePassword = async (data) => {
  try {
    const response = await postMethod(CHANGE_PASSWORD, data);
    return response;
  } catch (error) {}
};

//API: Get dashBoard details
export const getDashBoardDetails = async (data) => {
  try {
    const response = await getMethod(DASHBOARD_DETAILS, data);
    return response;
  } catch (error) {}
};

//API: Update the visibility
export const updateVisibility = async (data) => {
  try {
    const response = await postMethod(UPDATE_VISIBILITY, data);
    return response;
  } catch (error) {}
};

//API: Create new feed
export const createNewFeed = async (data) => {
  try {
    const response = await postMethod(ADD_FEED_CONTENT, data);
    return response;
  } catch (error) {}
};

//API: Fetch feed data
export const getFeedListning = async (data) => {
  try {
    const response = await getMethod(GET_FEED_CONTENT, data, {
      skipLoader: true,
    });
    return response;
  } catch (error) {}
};

//API: Fetch feed details
export const getFeedDetails = async (data) => {
  try {
    const response = await getMethod(GET_FEED_DETAILS, data);
    return response;
  } catch (error) {}
};

//API: Update feed content
export const updateFeedContent = async (data) => {
  try {
    const response = await postMethod(UPDATE_FEED_CONTENT, data);
    return response;
  } catch (error) {}
};

//API: Update feed actions
export const updateFeedActions = async (data) => {
  try {
    const response = await postMethod(UPDATE_FEED_ACTIONS, data);
    return response;
  } catch (error) {}
};

//API: Add exercise
export const addExercise = async (data) => {
  try {
    const response = await postMethod(CREATE_EXERCISE, data);
    return response;
  } catch (error) {}
};

//API: Edit exercise
export const editExercise = async (data) => {
  try {
    const response = await postMethod(EDIT_EXERCISE, data);
    return response;
  } catch (error) {}
};

//API: Get exercise
export const getExerciseList = async (data) => {
  try {
    const response = await getMethod(GET_EXERCISE_LIST, data, {
      skipLoader: true,
    });
    return response;
  } catch (error) {}
};

//API: delete exercise
export const deleteByAdmin = async (data) => {
  try {
    const response = await postMethod(DELETE_BY_ADMIN, data);
    return response;
  } catch (error) {}
};

//API: Masters add guest data
export const addGuestMasters = async (data) => {
  try {
    const response = await postMethod(ADD_GUEST_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Masters get guest data
export const getGuestMasters = async (params) => {
  try {
    const response = await getMethod(GET_GUEST_MASTER, params);
    return response;
  } catch (error) {}
};

//API: Masters delete guest data
export const deleteGuestMasters = async (data) => {
  try {
    const response = await postMethod(DELETE_GUEST_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Masters update guest data
export const updateGuestMasters = async (data) => {
  try {
    const response = await postMethod(UPDATE_GUEST_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Masters add goodFor data
export const addGoodForMasters = async (data) => {
  try {
    const response = await postMethod(ADD_GOODFOR_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Masters get goodFor data
export const getGoodForMasters = async (data) => {
  try {
    const response = await getMethod(GET_GOODFOR_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Masters delete goodFor data
export const deleteGoodForMasters = async (data) => {
  try {
    const response = await postMethod(DELETE_GOODFOR_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Masters update goodFor data
export const updateGoodForMasters = async (data) => {
  try {
    const response = await postMethod(UPDATE_GOODFOR_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Add equipment master
export const handleAddEquipmentMaster = async (data) => {
  try {
    const response = await postMethod(ADD_EQUIPMENT_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Masters get tag data
export const getTagMasters = async (params) => {
  try {
    const response = await getMethod(GET_TAG_MASTER, params);
    return response;
  } catch (error) {}
};

//API: Masters update tag data
export const updateTagMasters = async (data) => {
  try {
    const response = await postMethod(UPDATE_TAG_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Masters delete tag data
export const deleteTagMasters = async (data) => {
  try {
    const response = await postMethod(DELETE_TAG_MASTER, data);
    return response;
  } catch (error) {}
};

//API: fetch equipment master
export const handleFetchEquipmentData = async (data) => {
  try {
    const response = await getMethod(EQUIPMENT_MASTER_LIST, data);
    return response;
  } catch (error) {}
};

//API: Masters add tag data
export const addTagMasters = async (data) => {
  try {
    const response = await postMethod(ADD_TAG_MASTER, data);
    return response;
  } catch (error) {}
};
//API: fetch body part master
export const handleFetchBodyPartData = async (data) => {
  try {
    const response = await getMethod(BODYPARTS_MASTER_LIST, data);
    return response;
  } catch (error) {}
};
export const addBodyPartsMasters = async (data) => {
  try {
    const response = await postMethod(ADD_BODYPARTS_MASTER, data);
    return response;
  } catch (error) {}
};
export const deleteEquipmentMaster = async (data) => {
  try {
    const response = await postMethod(DELETE_EQUIPMENT_MASTER, data);
    return response;
  } catch (error) {}
};
export const deleteBodyPartMaster = async (data) => {
  try {
    const response = await postMethod(DELETE_BODYPARTS_MASTER, data);
    return response;
  } catch (error) {}
};
export const updateEquipmentMaster = async (data) => {
  try {
    const response = await postMethod(UPDATE_EQUIPMENT_MASTER, data);
    return response;
  } catch (error) {}
};
export const updateBodyPartMaster = async (data) => {
  try {
    const response = await postMethod(UPDATE_BODYPART_MASTER, data);
    return response;
  } catch (error) {}
};

export const addExerciseCategory = async (data) => {
  try {
    const response = await postMethod(ADD_EXERCISE_CATEGORY, data);
    return response;
  } catch (error) {}
};

//API: Delete exercise data
export const deleteExerciseCategory = async (data) => {
  try {
    const response = await postMethod(DELETE_EXERCISE_CATEGORY, data);
    return response;
  } catch (error) {}
};

//API: Edit exercise data
export const editExerciseCategory = async (data) => {
  try {
    const response = await postMethod(EDIT_EXERCISE_CATEGORY, data);
    return response;
  } catch (error) {}
};

export const handleGetExerciseCategory = async (data) => {
  try {
    const response = await getMethod(GET_EXERCISE_CATEGORY, data, {
      skipLoader: true,
    });
    return response;
  } catch (error) {}
};

//API: Masters get sliders data
export const getSlidersData = async (params) => {
  try {
    const response = await getMethod(GET_SLIDERS_MASTER, params);
    return response;
  } catch (error) {}
};

//API: Masters add sliders data
export const addSlidersData = async (data) => {
  try {
    const response = await postMethod(ADD_SLIDERS_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Masters delete sliders data
export const deleteSlidersData = async (data) => {
  try {
    const response = await postMethod(DELETE_SLIDERS_MASTER, data);
    return response;
  } catch (error) {}
};

//API: Fetch allowed users data
export const fetchAllowUsersLists = async (data, skipLoader = false) => {
  try {
    const response = await getMethod(GET_ALLOWED_USERS_LIST, data, {
      skipLoader: skipLoader,
    });
    return response;
  } catch (error) {}
};

//API: Add diet plan category
export const addDietPlanCategory = async (data) => {
  try {
    const response = await postMethod(ADD_DIET_CATEGORY, data);
    return response;
  } catch (error) {}
};

//API: Update diet plan category
export const updateDietPlanCategory = async (data) => {
  try {
    const response = await postMethod(UPDATE_DIET_CATEGORY, data);
    return response;
  } catch (error) {}
};

//API: Get diet plan category
export const getDietPlanCategory = async (data) => {
  try {
    const response = await getMethod(GET_DIET_CATEGORY, data, {
      skipLoader: true,
    });
    return response;
  } catch (error) {}
};

//API: Delete diet category data
export const deleteDietCategory = async (data) => {
  try {
    const response = await postMethod(DELETE_DIET_CATEGORY, data);
    return response;
  } catch (error) {}
};

//API: Get diet plan list
export const getDietPlanList = async (data) => {
  try {
    const response = await getMethod(GET_DIET_PLAN_LIST, data, {
      skipLoader: true,
    });
    return response;
  } catch (error) {}
};

//API: Delete diet plan
export const deleteDietPlan = async (data) => {
  try {
    const response = await postMethod(DELETE_DIET_PLAN, data);
    return response;
  } catch (error) {}
};

//API: Add diet plan
export const addDietPlan = async (data) => {
  try {
    const response = await postMethod(ADD_DIET_PLAN, data);
    return response;
  } catch (error) {}
};

//API: Edit diet plan
export const editDietPlan = async (data) => {
  try {
    const response = await postMethod(EDIT_DIET_PLAN, data);
    return response;
  } catch (error) {}
};

//API: Add video title
export const addVideoTitle = async (data) => {
  try {
    const response = await postMethod(ADD_VIDEO_TITLE, data);
    return response;
  } catch (error) {}
};

//API: Get video title
export const getVideoTitle = async (data) => {
  try {
    const response = await getMethod(GET_VIDEO_TITLE, data);
    return response;
  } catch (error) {}
};

//API: Edit video title
export const editVideoTitle = async (data) => {
  try {
    const response = await postMethod(EDIT_VIDEO_TITLE, data);
    return response;
  } catch (error) {}
};

//API: Delete video title
export const deleteVideoTitle = async (data) => {
  try {
    const response = await postMethod(DELETE_VIDEO_TITLE, data);
    return response;
  } catch (error) {}
};

//API: Get media title
export const getMediaTitle = async (data) => {
  try {
    const response = await getMethod(GET_MEDIA_TITLE, data);
    return response;
  } catch (error) {}
};

//API: Edit media title
export const editMediaTitle = async (data) => {
  try {
    const response = await postMethod(EDIT_MEDIA_TITLE, data);
    return response;
  } catch (error) {}
};

//API: Add media title
export const addMediaTitle = async (data) => {
  try {
    const response = await postMethod(ADD_MEDIA_TITLE, data);
    return response;
  } catch (error) {}
};

//API: Delete media title
export const deleteMediaTitle = async (data) => {
  try {
    const response = await postMethod(DELETE_MEDIA_TITLE, data);
    return response;
  } catch (error) {}
};

//API: Get stream tags
export const getStreamTags = async (data) => {
  try {
    const response = await getMethod(GET_STREAM_TAGS, data);
    return response;
  } catch (error) {}
};

//API: Add stream tags
export const addStreamTags = async (data) => {
  try {
    const response = await postMethod(ADD_STREAM_TAGS, data);
    return response;
  } catch (error) {}
};

//API: Edit stream tags
export const editStreamTags = async (data) => {
  try {
    const response = await postMethod(EDIT_STREAM_TAGS, data);
    return response;
  } catch (error) {}
};

//API: Delete stream tags
export const deleteStreamTags = async (data) => {
  try {
    const response = await postMethod(DELETE_STREAM_TAGS, data);
    return response;
  } catch (error) {}
};

//API: Get video category
export const getVideoCategory = async (data) => {
  try {
    const response = await getMethod(VIDEO_CATEGORY_LIST, data);
    return response;
  } catch (error) {}
};

//API: Add video category
export const addVideoCategory = async (data) => {
  try {
    const response = await postMethod(ADD_VIDEO_CATEGORY, data);
    return response;
  } catch (error) {}
};

//API: Edit video category
export const editVideoCategory = async (data) => {
  try {
    const response = await postMethod(EDIT_VIDEO_CATEGORY, data);
    return response;
  } catch (error) {}
};

//API: Delete video category
export const deleteVideoCategory = async (data) => {
  try {
    const response = await postMethod(DELETE_VIDEO_CATEGORY, data);
    return response;
  } catch (error) {}
};

//API: Get other pdf
export const getOtherPdfList = async (data) => {
  try {
    const response = await getMethod(OTHER_PDF_LIST, data);
    return response;
  } catch (error) {}
};

//API: Delete other pdf
export const deleteOtherPdf = async (data) => {
  try {
    const response = await postMethod(DELETE_OTHER_PDF, data);
    return response;
  } catch (error) {}
};

//API: Add other pdf
export const addOtherPdf = async (data) => {
  try {
    const response = await postMethod(ADD_OTHER_PDF, data);
    return response;
  } catch (error) {}
};

//API: Edit other pdf
export const editOtherPdf = async (data) => {
  try {
    const response = await postMethod(EDIT_OTHER_PDF, data);
    return response;
  } catch (error) {}
};

//API: Add search tag
export const addSearchTag = async (data) => {
  try {
    const response = await postMethod(ADD_SEARCH_TAG, data);
    return response;
  } catch (error) {}
};

//API: Edit search tag
export const editSearchTag = async (data) => {
  try {
    const response = await postMethod(EDIT_SEARCH_TAG, data);
    return response;
  } catch (error) {}
};

//API: Get search tags
export const getSearchTags = async (data) => {
  try {
    const response = await getMethod(GET_SEARCH_TAGS, data);
    return response;
  } catch (error) {}
};

//API: Delete search tags
export const deleteSearchTags = async (data) => {
  try {
    const response = await postMethod(DELETE_SEARCH_TAG, data);
    return response;
  } catch (error) {}
};

//API: Get stream collections
export const getStreamCollections = async (data) => {
  try {
    const response = await getMethod(GET_STREAM_COLLECTIONS, data);
    return response;
  } catch (error) {}
};

//API: Create stream collection
export const createStreamCollection = async (data) => {
  try {
    const response = await postMethod(CREATE_STREAM_COLLECTION, data);
    return response;
  } catch (error) {}
};

//API: Update stream collection
export const editStreamCollection = async (data) => {
  try {
    const response = await postMethod(EDIT_STREAM_COLLECTION, data);
    return response;
  } catch (error) {}
};

//API: Delete stream collection
export const deleteStreamCollection = async (data) => {
  try {
    const response = await postMethod(DELETE_STREAM_COLLECTION, data);
    return response;
  } catch (error) {}
};

//API: Add video stream
export const addVideoStream = async (data) => {
  try {
    const response = await postMethod(ADD_VIDEO_STREAM, data);
    return response;
  } catch (error) {}
};

//API: Edit video stream
export const editVideoStream = async (data) => {
  try {
    const response = await postMethod(EDIT_VIDEO_STREAM, data);
    return response;
  } catch (error) {}
};

//API: Get users data
export const getUsersData = async (data) => {
  try {
    const response = await getMethod(GET_USERS_LIST, data);
    return response;
  } catch (error) {}
};

//API: Delete users data
export const deleteUsersData = async (data) => {
  try {
    const response = await postMethod(DELETE_USERS, data);
    return response;
  } catch (error) {}
};

//API: Get Subscription List
export const getSubscriptionList = async (data) => {
  try {
    const response = await getMethod(GET_SUBSCRIPTION_LIST, data);
    return response;
  } catch (error) {}
};

//API: Export CSV
export const exportCSV = async (data) => {
  try {
    const response = await getMethod(EXPORT_CSV, data);
    return response;
  } catch (error) {}
};

//API: Export Web Subscription
export const exportWebSubscription = async (data) => {
  try {
    const response = await getMethod(EXPORT_WEB_CSV, data);
    return response;
  } catch (error) {}
};

//API: Add user
export const addUser = async (data) => {
  try {
    const response = await postMethod(ADD_USER, data);
    return response;
  } catch (error) {}
};
