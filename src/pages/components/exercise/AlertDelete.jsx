import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

export const showAlertDelete = ({
  title = "Alert",
  text = "",
  icon = "warning", // 'success' | 'error' | 'warning' | 'info' | 'question'
  width = "478px", // default width
  showCancelButton = true,
  reverseButtons = true,
  confirmButtonText = "Yes, delete it!",
  cancelButtonText = "Cancel",
  customClass = {},
  ...rest
}) => {
  return Swal.fire({
    title,
    text,
    icon,
    showCancelButton,
    reverseButtons,
    confirmButtonText,
    cancelButtonText,
    width,
    customClass: {
      title: "swal-title",
      htmlContainer: "swal-text",
      confirmButton: "swal-ok-button",
      cancelButton: "swal-cancel-button",
      ...customClass,
    },
    ...rest,
  });
};
