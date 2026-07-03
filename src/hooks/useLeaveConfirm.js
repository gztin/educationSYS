// composables/useLeaveConfirmListener.js
import { onMounted, onUnmounted } from "vue";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

/**
 * 註冊離開頁面前的攔截器：
 * - beforeunload：關閉分頁或重新整理（瀏覽器原生提示）
 * - keydown：攔截 F5 / Ctrl+R，顯示自訂彈窗
 */
export function useLeaveConfirmListener() {
  const confirmPopupStore = useConfirmPopupStore();

  /**
   * 處理瀏覽器原生離開事件（關閉分頁或重新整理按鈕）
   * 注意：無法顯示自訂彈窗，只能觸發瀏覽器預設提示
   */
  const handleBeforeUnload = (e) => {
    if (!confirmPopupStore.showDialogBeforeLeave) return;

    e.preventDefault();
    e.returnValue = "您尚未儲存資料，確定要離開嗎？"; // 雖然文字不會顯示，但這行是必要的
  };

  /**
   * 處理鍵盤事件：攔截 F5 / Ctrl+R，顯示自訂彈窗
   * 並在使用者點擊「確認」後執行重新整理
   */
  const handleKeydown = (e) => {
    if (e.key === "F5" || (e.key === "r" && e.ctrlKey)) {
      e.preventDefault();
      // 設定彈窗內容與按鈕行為
      confirmPopupStore.showDialog({
        title: "重新整理提示",
        content: "您尚未儲存資料，確定要重新整理頁面嗎？",
        buttonText1: "取消",
        buttonText2: "重新整理",
        buttonAction1: () => {
          // 取消：不做任何事
        },
        buttonAction2: () => {
          // 確認：執行重新整理
          location.reload();
        },
      });
    }
  };

  onMounted(() => {
    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("keydown", handleKeydown);
  });

  onUnmounted(() => {
    window.removeEventListener("beforeunload", handleBeforeUnload);
    window.removeEventListener("keydown", handleKeydown);
  });
}
