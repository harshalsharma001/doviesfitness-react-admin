import {
  ADD_BODYPARTS_MASTER,
  ADD_DIET_CATEGORY,
  ADD_DIET_PLAN,
  ADD_EQUIPMENT_MASTER,
  ADD_EXERCISE_CATEGORY,
  ADD_FEED_CONTENT,
  ADD_GOODFOR_MASTER,
  ADD_GUEST_MASTER,
  ADD_SLIDERS_MASTER,
  ADD_TAG_MASTER,
  ADD_VIDEO_TITLE,
  ADMIN_LOGIN,
  ADMIN_LOGOUT,
  BODYPARTS_MASTER_LIST,
  CHANGE_PASSWORD,
  CREATE_EXERCISE,
  DASHBOARD_DETAILS,
  DELETE_BODYPARTS_MASTER,
  DELETE_BY_ADMIN,
  DELETE_DIET_CATEGORY,
  DELETE_DIET_PLAN,
  DELETE_EQUIPMENT_MASTER,
  DELETE_EXERCISE_CATEGORY,
  DELETE_GOODFOR_MASTER,
  DELETE_GUEST_MASTER,
  DELETE_SLIDERS_MASTER,
  DELETE_TAG_MASTER,
  DELETE_VIDEO_TITLE,
  EDIT_DIET_PLAN,
  EDIT_EXERCISE,
  EDIT_EXERCISE_CATEGORY,
  EDIT_PROFILE,
  EDIT_VIDEO_TITLE,
  EQUIPMENT_MASTER_LIST,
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
  GET_SLIDERS_MASTER,
  GET_TAG_MASTER,
  GET_VIDEO_TITLE,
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
