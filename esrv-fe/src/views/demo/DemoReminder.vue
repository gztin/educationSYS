<template>
  <div class="inner-container">
    <h2>Reminder</h2>

    <div class="description">
      <p>此區塊提供 <code>Reminder</code> 的使用方式：</p>
      <ul>
        <li>
          透過
          <code>viewStateStore.setReminderType(n)</code> 設定顯示的貼心提醒類型
        </li>
        <li>
          透過 <code>viewStateStore.setIsReminderVisible(true)</code> 控制顯示
        </li>
        <li>
          支援的 <code>reminderType</code>：
          <ul>
            <li><code>1</code>：臨櫃預約開戶</li>
            <li><code>3</code>：線上開戶（開戶類型）</li>
            <li><code>4</code>：線上開戶（金融驗證）</li>
          </ul>
        </li>
      </ul>
    </div>

    <div class="button-group">
      <Button @click="setReminder(1)">類型 1（臨櫃預約）</Button>
      <Button @click="setReminder(3)">類型 3（線上開戶）</Button>
      <Button @click="setReminder(4)">類型 4（金融驗證）</Button>
    </div>

    <Reminder />

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Reminder from "@/components/Reminder.vue";
import { useViewStateStore } from "@/stores/viewState";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const viewStateStore = useViewStateStore();

const setReminder = (type) => {
  viewStateStore.setReminderType(type);
  viewStateStore.setIsReminderVisible(true);
};
</script>

<style scoped>
.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
