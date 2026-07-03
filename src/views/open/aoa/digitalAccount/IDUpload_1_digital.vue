<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">上傳你的證件</div>
      </div>
      <div class="heading-h5">請準備好以下證件</div>
      <div class="card">
        <div class="card-title heading-h6">身分證正反面</div>
        <div class="item-group">
          <div>
            <img src="@/assets/images/account/IDCard+.svg" alt="IDCard+" />
          </div>
          <div>
            <img src="@/assets/images/account/IDCard-.svg" alt="IDCard-" />
          </div>
        </div>
      </div>
      <!-- <div class="card">
                <div class="card-title title2 heading-h6">
                    第二證件 (健保卡、駕照或護照)
                </div>
                <div class="item-group-type2 group2" >
                    <div class="item-group-8">
                        <div>
                          <img src="@/assets/images/account/helthCard.svg" alt="helthCard" class="image" />
                        </div>
                        <div>
                            <img src="@/assets/images/account/driverCard.svg" alt="driverCard" class="image" />
                        </div>
                    </div>
                    <div>
                        <img src="@/assets/images/account/passport.svg" alt="passport" class="image" />
                    </div>
                </div>
            </div> -->
    </div>
    <div class="item-group-landscape">
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

import { aoaDataUpload } from "@/stores/open/aoa/digitalAccount/aoaDataUpload";
import Button from "@/components/Button.vue";

const router = useRouter();

// const goBack = () => {
//   router.push({ name: "AccountPhoneOTP_digital" });
// };

const nextStep = () => {
  aoaDataUpload("1");
  router.push({ name: "IDUpload_2_digital" });
};
</script>

<style scoped>
.btn {
  max-width: 500px;
}

.image {
  display: flex;
  justify-content: center; /* 水平方向居中 */
  align-items: center; /* 垂直方向居中 */
}

.card-title {
  position: absolute;
  top: 0px; /* 调整此值以控制距离顶部的距离 */
  left: 0px; /* 调整此值以控制距离左侧的距离 */
  display: flex;
  justify-content: center; /* 水平方向居中 */
  align-items: center; /* 垂直方向居中 */
  width: 128px;
  height: 40px;
  border-radius: 16px 0px 16px 0px;
  background: #ebf3f7;
}

.title2 {
  width: 256px;
}

.image {
  width: 100%;
}

.card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center; /* 水平方向居中 */
  align-items: center; /* 垂直方向居中 */
  width: 100%;
  height: 100%;
  padding: 56px 0px 16px 0px;
  border: 1px solid var(--disabled-border-color);
  border-radius: 16px;
  gap: 16px; /* 新增gap样式 */
}

.item-group {
  display: flex;
  align-items: center;
  gap: 16px;
}

.group2 {
  gap: 24px;
}

.item-group-type2 {
  display: flex;
  align-items: center;
  gap: 16px;
}

/* 768px 以下的畫面調整 */
@media (max-width: 768px) {
  .item-group {
    flex-direction: column; /* 改為直式排列 */
    gap: 8px;
  }
  .item-group-type2 {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0 16px; /* 添加左右16px的内边距 */
  }
}
</style>
