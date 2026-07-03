<template>
  <div class="item-group-40">
    <div class="item-group-20">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">帳戶升級</div>
      </div>
      <div class="item-group-24">
        <!--台幣帳戶start-->
        <div
          class="item-group-12"
          v-if="userInfoStore.accountUpgrade.accountList.length > 0"
        >
          <div class="item-group-16">
            <div class="heading-h5">臺幣帳戶</div>
            <div class="item-group-16">
              <div
                class="item-group-20"
                v-for="(account, index) in userInfoStore.accountUpgrade
                  .accountList"
                :key="index"
              >
                <SelectedCard
                  v-model="account.upgradeTwAccount"
                  @select="handleTWDAccountSelect(index)"
                >
                  <template #header>
                    <div class="item-group-landscape">
                      <div>
                        <img
                          src="@/assets/images/icon/account.svg"
                          alt="account icon"
                        />
                      </div>
                      <div class="item-group-4">
                        <div class="heading-h6">{{ account.productDesc }}</div>
                        <div class="paragraph-body1-EN">
                          {{ account.account }}
                        </div>
                      </div>
                    </div>
                  </template>
                  <template #body>
                    <div class="item-group-20">
                      <div class="item-group-4">
                        <div class="heading-h6">升級為</div>
                        <div class="item-group-landscape-4">
                          <ToggleButton
                            v-if="isProductTypeAbled(account.accountType, '02')"
                            :toggled="
                              isProductTypeAbled(account.accountType, '02')
                            "
                            :disabled="true"
                          >
                            活期儲蓄存款
                          </ToggleButton>
                          <ToggleButton
                            v-if="
                              account.interestCat === '0001' &&
                              isProductTypeAbled(account.accountType, '04')
                            "
                            :toggled="
                              isProductTypeAbled(account.accountType, '04')
                            "
                            :disabled="true"
                          >
                            綜合活期儲蓄存款
                          </ToggleButton>
                        </div>
                      </div>
                      <div class="item-group-4">
                        <div class="heading-h6">是否需要存摺</div>
                        <div class="item-group-landscape-4">
                          <ToggleGroup
                            v-model="account.booktype"
                            type="single"
                            :options="toggleGroupList"
                            @toggle-change="handleToggle('booktype', index)"
                          />
                        </div>
                      </div>
                    </div>
                  </template>
                </SelectedCard>
              </div>
            </div>
          </div>
        </div>
        <!--台幣帳戶end-->

        <!--外幣帳戶start-->
        <div
          class="item-group-12"
          v-if="userInfoStore.fcAccountUpgrade.accountList.length > 0"
        >
          <div class="heading-h6">外幣帳戶</div>
          <div class="item-group-16">
            <div
              v-for="(account, index) in userInfoStore.fcAccountUpgrade
                .accountList"
              :key="index"
            >
              <div class="item-group-20">
                <SelectedCard
                  v-model="account.upgradeFceAccount"
                  @select="handleFcAccountSelect(index)"
                >
                  <template #header>
                    <div class="item-group-landscape">
                      <div>
                        <img
                          src="@/assets/images/icon/account.svg"
                          alt="account icon"
                        />
                      </div>
                      <div class="item-group-4">
                        <div class="heading-h6">{{ account.prodName }}</div>
                        <div class="paragraph-body1-EN">
                          {{ account.fcAccount }}
                        </div>
                      </div>
                    </div>
                  </template>
                  <template #body>
                    <div class="item-group-20">
                      <div class="item-group-4">
                        <div class="heading-h6">升級為</div>
                        <div>
                          <ToggleButton :toggled="true" :disabled="true">
                            綜合活期存款
                          </ToggleButton>
                        </div>
                      </div>
                      <div class="item-group-4">
                        <div class="heading-h6">是否需要存摺</div>
                        <div class="item-group-landscape-4">
                          <ToggleGroup
                            v-model="account.fcBookType"
                            type="single"
                            :options="toggleGroupList"
                          />
                        </div>
                      </div>
                    </div>
                  </template>
                </SelectedCard>
              </div>
            </div>
          </div>
        </div>
        <!--外幣帳戶end-->
      </div>

      <div class="item-group-20"></div>
      <div>
        <div class="item-group-landscape">
          <Button outlined @click="goBack">上一步</Button>
          <Button @click="nextStep">下一步</Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { aoaDataUpload } from "@/stores/open/aoa/digitalAccount/aoaDataUpload";
import Button from "@/components/Button.vue";
import SelectedCard from "@/components/SelectedCard.vue";
import ToggleButton from "@/components/ToggleButton.vue";
import ToggleGroup from "@/components/ToggleGroup.vue";

// Pinia
const confirmPopupStore = useConfirmPopupStore();
//const dialogStore = useDialogStore();
const router = useRouter();
const userInfoStore = useUserInfoStore();

// --- States ---
const toggleGroupList = [
  { value: "N", label: "不需要" },
  { value: "Y", label: "需要" },
];

// --- Methods ---
/** 是否可選產品大類(活期/綜合活期) */
const isProductTypeAbled = (accountType, category) => {
  // accountType: 2102 / 2002 / 2104 / 2004
  // category: 02 / 04 (活期/綜合活期)
  if (["2102", "2002"].includes(accountType) && category === "02") return true;

  if (["2104", "2004"].includes(accountType) && category === "04") return true;

  return false;
};

const handleToggle = (field, index) => {
  if (field === "booktype") {
    console.log("userInfoStore.accountUpgrade", userInfoStore.accountUpgrade);
    const account = userInfoStore.accountUpgrade.accountList[index];
    console.log("account", account);

    // 判斷 booktype 是否有值，如果有值就換掉 accountType 第二個字
    account.productType = account.booktype
      ? account.accountType.substring(0, 1) +
        (account.booktype === "Y" ? "0" : "1") +
        account.accountType.substring(2)
      : "";
  }
};

const handleTWDAccountSelect = (selectedIndex) => {
  userInfoStore.accountUpgrade.accountList =
    userInfoStore.accountUpgrade.accountList.map((item, index) => ({
      ...item,
      upgradeTwAccount: index === selectedIndex,
    }));
};

const handleFcAccountSelect = (selectedIndex) => {
  userInfoStore.fcAccountUpgrade.accountList =
    userInfoStore.fcAccountUpgrade.accountList.map((item, index) => ({
      ...item,
      upgradeFceAccount: index === selectedIndex,
    }));
};

const goBack = () => {
  router.push({ name: "DataInput_3_digital" });
};

//空值檢核 下一步是否開啟
const validateInputs = () => {
  const requiredFields = [
    {
      name: "twAccount",
      validate: () => true,
      field: userInfoStore.accountUpgrade.accountList.some(
        (item) => item.upgradeTwAccount === true
      ),
    },
    {
      name: "fceAccount",
      validate: () => true,
      field: userInfoStore.fcAccountUpgrade.accountList.some(
        (item) => item.upgradeFceAccount === true
      ),
    },
  ];
  return requiredFields.some(
    ({ field, validate }) => Boolean(field) && validate()
  );
};

const nextStep = () => {
  if (validateInputs()) {
    const upgradeTwdItem = userInfoStore.accountUpgrade.accountList.find(
      (item) => item.upgradeTwAccount
    );
    const isTwBooktypeValid = upgradeTwdItem
      ? Boolean(upgradeTwdItem.booktype)
      : true;
    const upgradeFceItem = userInfoStore.fcAccountUpgrade.accountList.find(
      (item) => item.upgradeFceAccount
    );
    const isFcBookTypeValid = upgradeFceItem
      ? Boolean(upgradeFceItem.fcBookType)
      : true;

    if (!isTwBooktypeValid) {
      openBooktypeErrorPopup();
    } else if (!isFcBookTypeValid) {
      openFcBookTypeErrorPopup();
    } else {
      aoaDataUpload("7");
      router.push({ name: "DataInput_5_digital" });
    }
  } else {
    openErrorPopup();
  }
};

// 請選擇升級帳戶 Popup
const openErrorPopup = () => {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: "請選擇升級帳戶",
    buttonText2: "我知道了",
    buttonAction2: () => {},
  });
};

// 請選擇臺幣升級帳戶是否需要存摺 Popup
const openBooktypeErrorPopup = () => {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: "請選擇臺幣升級帳戶是否需要存摺",
    buttonText2: "我知道了",
    buttonAction2: () => {},
  });
};

// 請選擇外幣升級帳戶是否需要存摺 Popup
const openFcBookTypeErrorPopup = () => {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: "請選擇外幣升級帳戶是否需要存摺",
    buttonText2: "我知道了",
    buttonAction2: () => {},
  });
};
</script>

<style scoped>
.paragraph-body1-EN {
  text-align: left;
}

.item-group-landscape {
  align-items: center;
}

/* 768px 以下的畫面調整 */
@media (max-width: 768px) {
  .item-group {
    flex-direction: column;
    /* 改為直式排列 */
    gap: 8px;
  }

  .item-group-landscape-4 {
    flex-direction: column;
    /* 改為直式排列 */
    display: column;
    align-items: left;
    gap: 4px;
  }

  .item-group-type2 {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0 16px;
  }
}
</style>
