import { defineStore } from "pinia";
import { ref } from "vue";

export const useViewStateStore = defineStore("viewState", () => {
  const isReminderVisible = ref(false);
  const reminderType = ref(null);

  const setIsReminderVisible = (visible) => {
    isReminderVisible.value = visible;
  };

  // const allowedTypes = [1 ,2, 3, 4, 5];
  const setReminderType = (type) => {
    reminderType.value = type;
  };

  const reset = () => {
    isReminderVisible.value = false;
    reminderType.value = null;
  };

  return {
    isReminderVisible,
    setIsReminderVisible,
    reminderType,
    setReminderType,
    reset,
  };
});
