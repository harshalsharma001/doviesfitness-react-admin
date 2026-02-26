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
    minLength: {
      value: 2,
      message: "Minimum length should be 2.",
    },
  },
  guestName: {
    required: "Please fill guest name",
  },
  subTitle: {
    required: "Please fill sub title",
  },
  tagName: {
    required: "Please enter tag name.",
    minLength: {
      value: 2,
      message: "Minimum length should be 2.",
    },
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
    minLength: {
      value: 2,
      message: "Minimum length should be 2",
    },
  },
  pdfName: {
    required: "Please fill pdf name",
  },
  collectionTitle: {
    required: "Collection title field is required.",
  },
  collectionSubTitle: {
    required: "Collection subtitle field is required.",
  },
  sequenceNumber: {
    required: "Sequence number field is required.",
  },
  videoTitle: {
    required: "Video title is required.",
    minLength: {
      value: 2,
      message: "Video title can't be lesser than 2 characters.",
    },
  },
  videoDescription: {
    required: "Video description is required.",
  },
  userName: {
    required: "Please fill user name",
  },
  password: {
    required: "Please fill password",
  },
  startDate: {
    required: "Please select start date",
  },
};
