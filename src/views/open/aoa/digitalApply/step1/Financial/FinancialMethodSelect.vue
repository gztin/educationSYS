<template>
  <div class="item-group-24">
    <div class="item-group-4">
      <div class="heading-h6">選擇你的金融驗證方式</div>
      <div class="item-group-landscape">
        <ToggleGroup
          v-model="custInfo.accountType"
          type="single"
          :required="true"
          :options="toggleGroupList"
        />
      </div>
    </div>
    <template v-if="contentList.length">
      <div class="divider"></div>
      <div class="item-group-4">
        <div class="heading-h6">
          用{{ custInfo.accountTitle }}驗證，你的數位帳戶可以...
        </div>
        <div class="item-group-8 option-container">
          <div
            class="item-group-8"
            v-for="(item, index) in contentList"
            :key="index"
          >
            <div class="heading-h6">{{ item.title }}</div>

            <div
              class="child-group"
              v-for="(child, childIdx) in item.childList"
              :key="child.title || childIdx"
            >
              <div class="heading-h7" v-if="child.title">
                <template v-for="(part, i) in splitTitle(child.title)">
                  <span
                    v-if="isHighlightWord(part)"
                    class="highlight"
                    :key="`highlight-${i}`"
                  >
                    {{ part }}
                  </span>
                  <span v-else :key="`plain-${i}`">{{ part }}</span>
                </template>
              </div>
              <ul class="content-list">
                <li
                  v-for="(content, idx) in child.contents"
                  :key="`${content}-${idx}`"
                >
                  {{ content }}
                </li>
              </ul>
            </div>

            <div class="divider" v-if="index < contentList.length - 1"></div>
          </div>
        </div>
      </div>
      <!-- Buttons -->
      <div class="item-group-16">
        <Button
          :disabled="!custInfo.accountType"
          class="auto-width"
          @click="nextStep"
          >確認，輸入驗證資訊</Button
        >
      </div>
    </template>
  </div>
</template>
<script setup>
import { ref, watch, computed, onMounted } from "vue";
import { useRouter } from "vue-router";

import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useViewStateStore } from "@/stores/viewState";

import esrvService from "@/apis/esrv.js";

import { isMobileOrPad } from "@/utils/mobileDetective";

const router = useRouter();

const verificationStore = useUserVerificationStore();
const viewStateStore = useViewStateStore();

const custInfo = verificationStore.custInfo;
// 設定開啟貼心提醒
viewStateStore.setIsReminderVisible(true);
viewStateStore.setReminderType(7);

const fastID_open = ref("Y");

onMounted(async () => {
  verificationStore.resetCustInfoAccount();
  if (isMobileOrPad()) {
    toggleGroupList.value = [
      { value: "a", label: "銀行帳戶" },
      { value: "b", label: "信用卡" },
      { value: "e", label: "他行 Fast-ID" },
    ];
  } else {
    try {
      const switchKey = "FastID_open";
      const request = { payload: [switchKey] };
      const res = await esrvService.getSwitch(request);

      if (res.status === 200 && res.body?.[switchKey]) {
        fastID_open.value = res.body[switchKey];
      }
    } catch (e) {
      console.error("onMountedError:", e);
    }
    toggleGroupList.value = [
      { value: "a", label: "銀行帳戶" },
      { value: "b", label: "信用卡" },
      { value: "c", label: "自然人憑證+銀行帳戶" },
      { value: "d", label: "本行金融卡" },
    ];
    if (fastID_open.value === "Y") {
      toggleGroupList.value.push({ value: "e", label: "他行 Fast-ID" });
    }
  }
});

const toggleGroupList = ref([]);

const isHighlightWord = (word) => {
  return ["已持有", "未持有"].includes(word);
};
const splitTitle = (title) => {
  const keywords = ["已持有", "未持有"];
  const regex = new RegExp(`(${keywords.join("|")})`, "g");
  return title.split(regex).filter((str) => str !== "");
};

watch(
  () => custInfo.accountType,
  () => {
    if (custInfo.accountType) {
      custInfo.accountTitle = toggleGroupList.value.find(
        (item) => item.value === custInfo.accountType
      ).label;
    } else {
      custInfo.accountTitle = "";
    }
  }
);

const contentsMap = ref({
  a: [
    {
      title: "用元大銀行帳戶驗證",
      childList: [
        {
          contents: [
            "有轉帳功能，且可轉至他人帳戶",
            "轉帳限額：5萬/單筆、10萬/每日、20萬/每月",
          ],
        },
      ],
    },
    {
      title: "用其他銀行帳戶驗證",
      childList: [
        {
          contents: [
            "有轉帳功能，且可轉至他人帳戶",
            "轉帳限額：1萬/單筆、3萬/每日、5萬/每月",
          ],
        },
      ],
    },
  ],
  b: [
    {
      title: "用元大銀行信用卡驗證",
      childList: [
        {
          title: "如已持有本行臨櫃開立的存款帳戶",
          contents: [
            "有轉帳功能，且可轉至他人帳戶",
            "轉帳限額：5萬/單筆、10萬/每日、20萬/每月",
          ],
        },
        {
          title: "如未持有本行臨櫃開立的存款帳戶",
          contents: [
            "有轉帳功能，惟僅提供本人名下帳戶帳務服務，無法轉至他人帳戶",
            "轉帳限額：1萬/單筆、3萬/每日、5萬/每月",
          ],
        },
      ],
    },
    {
      title: "用其他銀行信用卡驗證",
      childList: [
        {
          contents: [
            "有轉帳功能，惟僅提供本人名下帳戶帳務服務，無法轉至他人帳戶",
            "轉帳限額：1萬/單筆、3萬/每日、5萬/每月",
          ],
        },
      ],
    },
  ],
  c: [
    {
      title: "用自然人憑證帳戶+銀行帳戶驗證",
      childList: [
        {
          contents: [
            "有轉帳功能，且可轉至他人帳戶",
            "轉帳限額：5萬/單筆、10萬/每日、20萬/每月",
          ],
        },
      ],
    },
  ],
  d: [
    {
      title: "用本行金融卡帳戶驗證",
      childList: [
        {
          contents: [
            "有轉帳功能，且可轉至他人帳戶",
            "轉帳限額：5萬/單筆、10萬/每日、20萬/每月",
          ],
        },
      ],
    },
  ],
  e: [
    {
      title: "用他行Fast-ID驗證",
      childList: [
        {
          contents: [
            "有轉帳功能，且可轉至他人帳戶",
            "轉帳限額：1萬/單筆、3萬/每日、5萬/每月",
          ],
        },
      ],
    },
  ],
});

const contentList = computed(
  () => contentsMap.value[custInfo.accountType] || []
);

const routeMap = {
  a: "BankAccountVerification",
  b: "CreditCardVerification",
  c: "NIDVerification",
  d: "DebitVerification",
  e: "FastIDVerification",
};

const goNext = () => {
  router.push({ name: routeMap[custInfo.accountType] });
};

const nextStep = () => {
  if (custInfo.accountType) {
    viewStateStore.reset();
    goNext();
  }
};
</script>
<style scoped>
.option-container {
  padding: 12px;
  background-color: #fafafa;
}
.highlight {
  color: var(--highlight-color);
  font-weight: bold;
}

.auto-width {
  max-width: none;
}
</style>
