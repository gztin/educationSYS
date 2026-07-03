<template>
  <LoadingMask />
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useC3Store } from "@/stores/twid/c3/c3Store";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import c3Service from "@/apis/c3";
import LoadingMask from "@/components/RedirectLoading.vue";
import { defaultErrorMsg } from "@/utils/errorHandler";

const c3Store = useC3Store();
const confirmPopupStore = useConfirmPopupStore();
const c3uuid = ref(null);

const router = useRouter();
onMounted(() => {
  const historyParam = history.state.params;
  c3uuid.value = historyParam.uuid;
  c3Store.setC3Uuid(c3uuid.value);

  // 取得所有IP
  getAllUrls();

  // QueryClientCert
  router.push({ name: "C3QueryClientCert" });
});

/* getAllUrls */
const getAllUrls = async () => {
  try {
    const response = await c3Service.getAllUrls();
    return response.body;
  } catch (error) {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: defaultErrorMsg,
      cancelAble: false,
      buttonText2: "我知道了",
      buttonAction2: () => {
        router.push({ name: "LoanHomepage" });
      },
    });
  }
};
</script>
