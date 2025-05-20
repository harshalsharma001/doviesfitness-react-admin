import {
  ADMIN_LOGIN,
  ADMIN_LOGOUT,
  EDIT_PROFILE,
  FETCH_PROFILE,
  UPDATE_PAYPAL,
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
