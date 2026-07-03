import { defineStore } from "pinia";
import { ref } from "vue";

export const useErrorPageStore = defineStore("errorPage", () => {
  const isVisible = ref(false);
  const title = ref("");
  const content = ref("");
  const image = ref("");
  const button1Text = ref("Close");
  const button2Text = ref("Close");
  const button1Action = ref(null);
  const button2Action = ref(null);

  const showErrorPage = ({
    title: pageTitle,
    content: pageContent,
    image: pageImage,
    button1Text: btn1Text,
    button2Text: btn2Text,
    button1Action: btn1Action,
    button2Action: btn2Action,
  }) => {
    title.value = pageTitle;
    content.value = pageContent;
    image.value = pageImage;
    button1Text.value = btn1Text;
    button2Text.value = btn2Text;
    button1Action.value = btn1Action;
    button2Action.value = btn2Action;
    isVisible.value = true;
  };

  const hideErrorPage = () => {
    isVisible.value = false;
  };

  return {
    isVisible,
    title,
    content,
    image,
    button1Text,
    button2Text,
    button1Action,
    button2Action,
    showErrorPage,
    hideErrorPage,
  };
});
