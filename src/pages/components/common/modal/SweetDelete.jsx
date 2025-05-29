import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

export const SweetDelete = async ({
  title = "Alert",
  text = "",
  icon = "warning",
  width = "478px",
  showCancelButton = true,
  reverseButtons = true,
  confirmButtonText = "Yes, delete it!",
  cancelButtonText = "Cancel",
  customClass = {},
  onConfirm = () => {}, // <- Your passed function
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
    allowOutsideClick: false, // Prevent clicks outside the popup
    customClass: {
      title: "swal-title",
      htmlContainer: "swal-text",
      confirmButton: "swal-ok-button",
      cancelButton: "swal-cancel-button",
      ...customClass,
    },
    ...rest,
  }).then((result) => {
    if (result.isConfirmed) {
      onConfirm(); // ✅ Trigger your callback
    }
  });
};
