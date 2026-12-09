/** SweetAlertHandling **/
import Swal from "sweetalert2";
import { Messages, formatPrice } from "./config";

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

// ECOLOOP: to'lovdan keyingi rahmat oynasi — buyurtma summasining 30% qayerga ketishi va +1 eco ball
const ecoShares = [
  { label: "Tree planting and clean-ups", share: 15, kind: "events" },
  { label: "Farm days for kids", share: 9, kind: "kids" },
  { label: "Donation fund", share: 6, kind: "fund" },
];

export const sweetThankYou = async (orderTotal: number, orderDelivery: number) => {
  const itemsTotal = orderTotal - orderDelivery;
  const ecoTotal = Math.round((itemsTotal * 30) / 100);
  const bar =
    `<span class="ty-bar_business" style="flex:70"></span>` +
    ecoShares
      .map((s) => `<span class="ty-bar_${s.kind}" style="flex:${s.share}"></span>`)
      .join("");
  const rows = ecoShares
    .map(
      (s) =>
        `<li><span class="ty-dot ty-bar_${s.kind}"></span>${s.label}<b>${formatPrice(
          Math.round((itemsTotal * s.share) / 100),
        )}</b></li>`,
    )
    .join("");

  await Swal.fire({
    title: "Thank you, your order is paid",
    html: `
      <p class="ty-lead">We received ${formatPrice(orderTotal)} and are preparing your delivery now.</p>
      <div class="ty-point"><b>+1</b><span>eco point added to your profile</span></div>
      <p class="ty-split-title">${formatPrice(ecoTotal)} of your order (30%) goes to eco development</p>
      <div class="ty-bar">${bar}</div>
      <ul class="ty-list">${rows}</ul>
    `,
    confirmButtonText: "Track my order",
    buttonsStyling: false,
    customClass: {
      popup: "eco-dialog eco-thanks",
      title: "eco-dialog-title",
      htmlContainer: "eco-dialog-text",
      actions: "eco-dialog-actions",
      confirmButton: "eco-btn eco-btn_primary",
    },
  });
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
