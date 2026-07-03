<template>
  <!-- DO -->
  <form
    :action="props.action"
    method="post"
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
      name="ApiVersion"
      :value="props.apiVersion"
    /><!--API 版本-->
    <input
      type="hidden"
      name="HashKeyNo"
      :value="props.hashKeyNo"
    /><!--HashKey 組別-->
    <input
      type="hidden"
      name="VerifyNo"
      :value="props.verifyNo"
    /><!--驗證編號-->
    <input type="hidden" name="Token" :value="props.token" /><!--通行證-->
    <input
      type="hidden"
      name="IdentifyNo"
      :value="props.identifyNo"
    /><!--驗證碼-->

    <input type="hidden" name="timevalue" value="0" />
    <input type="hidden" name="cid" :value="props.cid" />
    <input type="hidden" name="zid" :value="props.zid" />
  </form>
</template>
<script setup>
import { defineProps } from "vue";

const props = defineProps({
  action: String,
  businessNo: String,
  apiVersion: String,
  hashKeyNo: String,
  verifyNo: String,
  token: String,
  identifyNo: String,
  cid: String,
  zid: String,
});

const handleSubmit = () => {
  return false;
};
</script>
