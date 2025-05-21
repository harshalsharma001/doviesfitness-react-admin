const commonMsg = "Please fill required fields";

export const validationRules = {
  fullName: {
    required: commonMsg,
  },
  loginName: {
    required: commonMsg,
  },
  email: {
    required: commonMsg,
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Please fill valid email address",
    },
  },
  oldPassword: {
    required: commonMsg,
  },
  newPassword: {
    required: commonMsg,
    minLength: {
      value: 6,
      message: "New password must be of minimum 6 characters length",
    },
  },
  confirmPassword: {
    required: commonMsg,
  },
  paypalId: {
    required: commonMsg,
  },
  workoutName: {
    required: "Please fill workout name",
  },
  categoryName: {
    required: "Please fill exercise category",
  },
};
