import { onBeforeMount, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";

export function useBeforeunload() {
  const route = useRoute();

  const exceptPath = ["Homepage"];

  const onBeforeunload = (e) => {
    e = e || window.event;

    if (e && route.name && !route.name.includes(exceptPath)) {
      e.preventDefault();
      e.returnValue = "您的資料尚未送出，確定要離開流程嗎？";
      return "您的資料尚未送出，確定要離開流程嗎？";
    }
  };

  onBeforeMount(() => {
    window.addEventListener("beforeunload", onBeforeunload);
  });

  onBeforeUnmount(() => {
    window.removeEventListener("beforeunload", onBeforeunload);
  });
}
