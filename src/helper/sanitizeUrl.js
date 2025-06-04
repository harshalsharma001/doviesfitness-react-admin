export const sanitizeUrl = (url) => {
  if (typeof url !== "string") return url;
  return url.replace(/\\\//g, "/");
};
