const errorMessages = {
  100: "Header is missing.",
  104: "Invalid token.",
  200: "Success.",
  500: "Internal server error.",
};

export async function getErrorMessage(code) {
  const text = errorMessages[code];
  return text ? text : "An unexpected error occurred.";
}
