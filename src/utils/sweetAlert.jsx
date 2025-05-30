import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

export const showAlert = ({
  title = "Alert",
  text = "",
  icon = "info", // 'success' | 'error' | 'warning' | 'info' | 'question'
  confirmButtonText = "OK",
  width = "478px", // default width
  customClass = {},
  ...rest
}) => {
  return Swal.fire({
    title,
    text,
    icon,
    confirmButtonText,
    width,
    allowOutsideClick: false, // Prevent clicks outside the popup
    customClass: {
      title: "swal-title",
      htmlContainer: "swal-text",
      confirmButton: "swal-ok-button",
      ...customClass,
    },
    ...rest,
  });
};
