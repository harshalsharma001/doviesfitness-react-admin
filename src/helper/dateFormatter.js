import dayjs from "dayjs";

export const formatDate = (date) => {
  if (!date) return "";
  const formattedDate = dayjs(date).format("DD MMM, YYYY");
  return formattedDate;
};
