<template>
  <!-- QueryClientCert -->
  <form
    :action="props.action"
    method="POST"
    enctype="application/x-www-form-urlencoded;charset=utf-8"
    @submit.prevent="handleSubmit"
  >
    <input
      type="hidden"
      name="BusinessNo"
      :value="props.businessNo"
    /><!--應用平台代號-->
    <input
      type="hidden"
      name="MemberNo"
      :value="props.memberNo"
    /><!--唯一識別值-->
    <input
      type="hidden"
      name="ReturnURL"
      :value="props.returnURL"
    /><!--網頁拋轉-->
    <input type="hidden" name="ReturnParams" :value="props.returnParams" />

    <input type="hidden" name="timevalue" :value="props.timevalue" />
    <input type="hidden" name="cid" :value="props.cid" />
    <input type="hidden" name="zid" :value="props.ztoken" />
  </form>
</template>
<script setup>
import { defineProps } from "vue";

const props = defineProps({
  action: String,
  businessNo: String,
  memberNo: String,
  returnURL: String,
  returnParams: String,
  timevalue: String,
  cid: String,
  zid: String,
});

const handleSubmit = () => {
  return false;
};
</script>
