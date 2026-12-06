/** SweetAlertHandling **/
import Swal from "sweetalert2";
import { Messages } from "./config";

// ECOLOOP: standart alert o'rniga sayt uslubidagi markazdagi xabar kartasi
const ecoToast = (kind: "error" | "success", msg: string, duration: number) =>
  Swal.fire({
    title: kind === "error" ? "Something needs a fix" : "Done",
    text: msg,
    position: "center",
    showConfirmButton: false,
    timer: duration,
    customClass: {
      popup: `eco-alert eco-alert_${kind}`,
      title: "eco-alert-title",
      htmlContainer: "eco-alert-text",
    },
  });

export const sweetErrorHandling = async (err: any) => {
  const error = err.response?.data ?? err;
  const message = error?.message ?? Messages.error1;
  await ecoToast("error", message, 3000);
};

export const sweetTopSuccessAlert = async (
  msg: string,
  duration: number = 2000,
) => {
  await ecoToast("success", msg, duration);
};

export const sweetTopSmallSuccessAlert = async (
  msg: string,
  duration: number = 2000,
) => {
  ecoToast("success", msg, duration).then();
};

// ECOLOOP: brauzerning window.confirm() o'rniga sayt uslubidagi tasdiqlash oynasi
export const sweetConfirm = async (
  title: string,
  text: string,
  confirmText: string,
  cancelText: string = "Cancel",
): Promise<boolean> => {
  const result = await Swal.fire({
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    reverseButtons: true,
    focusCancel: true,
    buttonsStyling: false,
    customClass: {
      popup: "eco-dialog",
      title: "eco-dialog-title",
      htmlContainer: "eco-dialog-text",
      actions: "eco-dialog-actions",
      confirmButton: "eco-btn eco-btn_primary",
      cancelButton: "eco-btn eco-btn_ghost",
    },
  });
  return result.isConfirmed;
};

export const sweetFailureProvider = (
  msg: string,
  show_button: boolean = false,
  forward_url: string = "",
) => {
  Swal.fire({
    title: msg,
    showConfirmButton: show_button,
    confirmButtonText: "OK",
    buttonsStyling: false,
    customClass: {
      popup: "eco-dialog",
      title: "eco-dialog-title",
      actions: "eco-dialog-actions",
      confirmButton: "eco-btn eco-btn_primary",
    },
  }).then(() => {
    if (forward_url !== "") {
      window.location.replace(forward_url);
    }
  });
};
