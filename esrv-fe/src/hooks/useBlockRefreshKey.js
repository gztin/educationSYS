import { ref, onMounted, onUnmounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

export function useBlockRefreshKey() {
  const router = useRouter();
  const route = useRoute();
  const confirmPopupStore = useConfirmPopupStore();

  const exceptPath = ["Homepage"];
  const refreshPopupOpen = ref(false);

  const process = (e) => {
    e.preventDefault();
    closeFn();
  };

  // detect refresh key
  const keydownEvent = (e) => {
    if (route.name && route.name.includes(exceptPath)) return;

    // F5
    if ((e.which || e.keyCode) === 116) {
      process(e);
    }

    // CTRL + R
    if ((e.which || e.keyCode) === 82 && e.ctrlKey) {
      process(e);
    }
  };

  const openRefreshPopup = () => {
    refreshPopupOpen.value = true;

    return new Promise((resolve) => {
      confirmPopupStore.showDialog({
        title: "頁面更新提示",
        content: "您的資料尚未送出，確定要離開流程嗎？",
        buttonText1: "確認",
        buttonText2: "取消",
        buttonAction1: async () => {
          return resolve(true);
        },
        buttonAction2: async () => {
          return resolve(false);
        },
      });
    });
  };

  const closeFn = async () => {
    const result = await openRefreshPopup();

    refreshPopupOpen.value = false;

    if (result) {
      router.push("/Homepage");
    }
  };

  onMounted(() => {
    window.addEventListener("keydown", keydownEvent);
  });

  onUnmounted(() => {
    window.removeEventListener("keydown", keydownEvent);
  });

  return {
    refreshPopupOpen,
  };
}
