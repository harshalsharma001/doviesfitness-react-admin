const commonMsg = "Please fill required fields";

export const validationRules = {
  fullName: {
    required: "Please fill full name",
  },
  loginName: {
    required: "Please fill login name",
  },
  email: {
    required: "Please fill email id",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Please fill valid email address",
    },
  },
  oldPassword: {
    required: "Please fill old password",
  },
  newPassword: {
    required: "Please fill new password",
    minLength: {
      value: 6,
      message: "New password must be of minimum 6 characters length",
    },
  },
  confirmPassword: {
    required: "Please fill confirm password",
  },
  paypalId: {
    required: "Please fill paypal id",
  },
  workoutName: {
    required: "Please fill workout name",
  },
  dietPlanName: {
    required: "Please fill diet plan name",
  },
  categoryName: {
    required: "Please fill category name",
  },
  guestName: {
    required: "Please fill guest name",
  },
  subTitle: {
    required: "Please fill sub title",
  },
  tagName: {
    required: "Please fill tag master name",
  },
  goodForName: {
    required: "Please fill good for master name",
  },
  exerciseName: {
    required: "Please fill exercise name",
  },
  equipmentName: {
    required: "Please fill equipment master name",
  },
  bodyPartName: {
    required: "Please fill body part master name",
  },
  titleName: {
    required: "Please enter title name",
  },
};
