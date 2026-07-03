<template>
  <footer class="footer">
    <div class="footer-text">
      <p>Copyright © Yuanta Commercial Bank Co. Ltd. All Rights Reserved.</p>
      <div class="contact-info">
        <p>地址：106 台北市大安區仁愛路三段157號</p>
        <p>
          <span>官網留言：</span>
          <a
            class="reset"
            :href="contactWithMeUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            與我聯絡
          </a>
        </p>
        <p>客服專線：0800-688-168</p>
        <p>版本號：{{ nextReleaseDate }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from "vue";

const contactWithMeUrl = ref("");

// 讀取 build 注入的 env 值
const nextRelease = (process.env.VUE_APP_NEXT_RELEASE_DATE || "").trim();
const buildTS = (process.env.VUE_APP_BUILD_TIMESTAMP || "").trim();

const nextReleaseDate = nextRelease || buildTS || "";

onMounted(() => {
  if (process.env?.VUE_APP_REDIRECT_DOMAIN) {
    contactWithMeUrl.value = `${process.env.VUE_APP_REDIRECT_DOMAIN}/bank/service/customer/suggest/list.do`;
  }
});
</script>

<style scoped>
.footer {
  width: 100%;
  background-color: #007fe0;
  color: white;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Phone styles */
@media (max-width: 767px) {
  .footer {
    height: auto;
    min-height: 121px;
    padding: 8px 16px;
  }

  .footer-text {
    display: flex;
    flex-direction: column;
    width: 100%;
    font-family: Noto Sans TC;
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    text-align: left;
    gap: 5px;
  }

  .footer-text p,
  .footer-text .contact-info p {
    margin: 5px 0;
  }
}

/* Tablet and Web styles */
@media (min-width: 768px) {
  .footer {
    height: 80px;
  }

  .footer-text {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-family: Noto Sans TC;
    font-size: 13px;
    font-weight: 400;
    line-height: 19.5px;
    text-align: center;
  }

  .footer-text .contact-info {
    display: flex;
    gap: 5px;
  }

  .footer-text p,
  .footer-text .contact-info p {
    margin: 0;
  }
}
</style>
