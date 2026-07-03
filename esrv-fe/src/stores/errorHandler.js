import { useConfirmPopupStore } from "@/stores/confirmPopup";

export function setErrorMessage(msg) {
  const confirmPopupStore = useConfirmPopupStore();
  confirmPopupStore.showDialog(msg);
}
