import toastr from "toastr";

// Function to initialize and configure Toastr globally
export const configureToastr = () => {
  toastr.options = {
    preventDuplicates: true, // Prevents duplicate messages
    positionClass: "toast-top-center", // Center position
    timeOut: 2000,
  };
};
