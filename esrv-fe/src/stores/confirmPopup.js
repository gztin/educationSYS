import { defineStore } from "pinia";
import { ref } from "vue";

import { isBoolean } from "@/utils/helperUtils";

export const useConfirmPopupStore = defineStore("confirmPopup", () => {
  const showDialogBeforeLeave = ref(true);
  const isVisible = ref(false);
  const title = ref("");
  const content = ref("");
  const image = ref("");
  const cancelAble = ref(true);
  const buttonText1 = ref("Close");
  const buttonAction1 = ref(null);
  const buttonText2 = ref("");
  const buttonAction2 = ref(null);

  const defaultErrorMessage = ref("系統維護中，請稍後再試，或請洽臨櫃辦理。");

  const showDialog = ({
    title: dialogTitle,
    content: dialogContent,
    image: dialogImage,
    buttonText1: btnText1,
    buttonAction1: btnAction1,
    buttonText2: btnText2,
    buttonAction2: btnAction2,
    cancelAble: btnCancelAble,
    autoClose = true,
  }) => {
    title.value = dialogTitle;
    content.value = dialogContent || defaultErrorMessage;
    image.value = dialogImage;
    buttonText1.value = btnText1;
    buttonAction1.value = () => {
      if (autoClose) isVisible.value = false;
      if (typeof btnAction1 === "function") btnAction1();
    };
    buttonText2.value = btnText2;
    buttonAction2.value = () => {
      if (autoClose) isVisible.value = false;
      if (typeof btnAction2 === "function") btnAction2();
    };
    isVisible.value = true;
    cancelAble.value = isBoolean(btnCancelAble) ? btnCancelAble : true;
  };
  const hideDialog = () => {
    isVisible.value = false;
  };

  return {
    showDialogBeforeLeave,
    isVisible,
    title,
    content,
    image,
    cancelAble,
    buttonText1,
    buttonAction1,
    buttonText2,
    buttonAction2,
    showDialog,
    hideDialog,
  };
});
