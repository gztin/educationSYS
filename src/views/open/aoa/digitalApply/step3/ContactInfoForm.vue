<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">通訊資料</div>
      </div>
      <div class="item-group-20">
        <!--手機號碼start-->
        <div class="item-group-4">
          <div class="heading-h6">手機號碼</div>
          <div class="paragraph-body1-EN">
            {{
              contactData.mobile?.replace(/^(\d{4})\d{3}(\d{3})$/, "$1***$2")
            }}
          </div>
        </div>
        <!--手機號碼end-->

        <!--聯絡電話(選填)start-->
        <div class="item-group-4">
          <div class="heading-h6">聯絡電話(選填)</div>
          <div class="item-group-landscape">
            <Dropdown
              class="two-chars-width"
              placeholder="區碼"
              v-model="contactData.areaCode"
              :options="areaCodeList"
              :type="errors.areaCode.type"
              :message="errors.areaCode.message"
              @update:modelValue="validatePhoneRelation"
            />
            <FieldInput
              title=""
              class="eight-chars-width"
              placeholder="電話號碼"
              v-model="contactData.telephone"
              inputmode="numeric"
              maxLength="8"
              :type="errors.telephone.type"
              :message="errors.telephone.message"
              @input="validationPhone('telephone')"
              @update:modelValue="validatePhoneRelation"
            />
            <FieldInput
              title=""
              class="four-chars-width"
              placeholder="分機"
              v-model="contactData.extensionNumber"
              inputmode="numeric"
              maxLength="5"
              :type="errors.extensionNumber.type"
              :message="errors.extensionNumber.message"
              @input="validationPhone('extensionNumber')"
              @update:modelValue="validatePhoneRelation"
            />
          </div>
        </div>
        <!--聯絡電話(選填)end-->

        <!--戶籍地址start-->
        <div>
          <div class="item-group-4">
            <div class="heading-h6">戶籍地址</div>
            <div class="paragraph-body1" style="color: var(--highlight-color)">
              需與身分證件地址一致
            </div>
          </div>

          <div class="item-group-8">
            <FieldInput
              title=""
              type="disabled"
              class="four-chars-width"
              placeholder="郵遞區號"
              message=""
              v-model="contactData.registeredZipCode"
            />
            <Dropdown
              placeholder="請選擇縣市"
              v-model="contactData.registeredCity"
              :options="getCityList()"
              :type="errors.registeredCity.type"
              :message="errors.registeredCity.message"
              @update:modelValue="updateRegisteredTownList"
            />
            <div class="item-group-landscape">
              <Dropdown
                placeholder="請選擇區域"
                v-model="contactData.registeredDistrict"
                :options="registeredTownList"
                :type="errors.registeredDistrict.type"
                :message="errors.registeredDistrict.message"
                @update:modelValue="updateRegisteredZipCode"
              />
            </div>
            <div class="d-flex align-center">
              <div class="item-group-landscape">
                <FieldInput
                  class="four-chars-width"
                  placeholder="請輸入"
                  maxLength="3"
                  v-model="contactData.registeredLocalUnitsName"
                  :type="errors.registeredLocalUnitsName.type"
                  :message="errors.registeredLocalUnitsName.message"
                />
                <Dropdown
                  class="four-chars-width"
                  placeholder="請選擇"
                  v-model="contactData.registeredLocalUnits"
                  :options="getLocalUnits()"
                  :type="errors.registeredLocalUnits.type"
                  :message="errors.registeredLocalUnits.message"
                />
                <FieldInput
                  class="four-chars-width"
                  placeholder="請輸入"
                  maxLength="3"
                  v-model="contactData.registeredNeighborhood"
                  :type="errors.registeredNeighborhood.type"
                  :message="errors.registeredNeighborhood.message"
                  @update:modelValue="formatRegisteredNeighborhood"
                />
              </div>
              <div>鄰</div>
            </div>
            <FieldInput
              title=""
              placeholder="請輸入詳細地址"
              maxLength="23"
              v-model="contactData.registeredAddress"
              :type="errors.registeredAddress.type"
              :message="errors.registeredAddress.message"
              @update:modelValue="formatRegisteredAddress"
            />
          </div>
        </div>
        <!--戶籍地址end-->

        <!--通訊地址start-->
        <div class="item-group-4">
          <div class="d-flex justify-space-between">
            <div class="heading-h6">通訊地址</div>
            <Checkbox
              :options="checkboxItems"
              v-model="contactData.isSameAddr"
              @update:modelValue="handleSelectedCheckbox"
            />
          </div>
          <div class="item-group-8">
            <FieldInput
              class="four-chars-width"
              placeholder="郵遞區號"
              v-model="contactData.mailingZipCode"
              type="disabled"
              :message="errors.mailingZipCode.message"
            />
            <Dropdown
              placeholder="請選擇縣市"
              v-model="contactData.mailingCity"
              :options="getCityList()"
              :type="errors.mailingCity.type"
              :message="errors.mailingCity.message"
              @update:modelValue="updateMailingTownList"
            />
            <Dropdown
              placeholder="請選擇區域"
              v-model="contactData.mailingDistrict"
              :type="errors.mailingDistrict.type"
              :message="errors.mailingDistrict.message"
              :options="mailingTownList"
              @update:modelValue="updateMailingTownZipCode"
            />
            <FieldInput
              title=""
              maxLength="23"
              placeholder="請輸入通訊地址"
              v-model="contactData.mailingAddress"
              :type="errors.mailingAddress.type"
              :message="errors.mailingAddress.message"
              @update:modelValue="formatMailingAddress"
            />
          </div>
        </div>
        <!--通訊地址end-->
      </div>
    </div>
    <div>
      <div v-show="pageType === 'normal'" class="item-group-landscape">
        <Button outlined @click="goPrev(0)">上一步</Button>
        <Button @click="handleSubmit">下一步</Button>
      </div>
      <div v-show="pageType === 'modify'">
        <Button class="button" @click="handleSubmit">下一步</Button>
      </div>
    </div>

    <!-- 請再次確認您的聯絡資訊對話框 -->
    <Dialog :disableHeader="true" v-if="openConfirmDialog">
      <template #content>
        <div class="item-group-24 dialog-container px-4">
          <div class="heading-h4">請再次確認您的聯絡資訊</div>
          <div class="item-group-16">
            <ul class="heading-h6 font-weight-700 big-dot">
              <li v-if="contactData.areaCode?.value && contactData.telephone">
                連絡電話：{{ contactData.areaCode.value
                }}<span v-if="contactData.areaCode && contactData.telephone"
                  >-</span
                >{{ contactData.telephone }}
                <span v-if="contactData.extensionNumber"
                  >分機{{ contactData.extensionNumber }}</span
                >
              </li>
              <li>Email： {{ personalData.email }}</li>
              <li>
                戶籍地址：
                <span
                  >{{ contactData.registeredZipCode }}
                  {{ contactData.registeredCity.label }}</span
                >
                <span>{{ contactData.registeredDistrict.label }}</span>
                <span>{{ contactData.registeredLocalUnitsName }}</span>
                <span>{{ contactData.registeredLocalUnits.label }}</span>
                <span v-if="contactData.registeredNeighborhood"
                  >{{ contactData.registeredNeighborhood }}鄰</span
                ><span>{{ contactData.registeredAddress }}</span>
              </li>
              <li>
                通訊地址：
                <span
                  >{{ contactData.mailingZipCode }}
                  {{ contactData.mailingCity.label }}</span
                >
                <span>{{ contactData.mailingDistrict.label }}</span>
                <span>{{ contactData.mailingAddress }}</span>
              </li>
            </ul>
            <div class="divider"></div>
            <div>
              <div class="paragraph-body1">
                提醒您，本次申請變更連絡資訊於送出後，於開戶申請一併進行審核：
              </div>
              <ul class="paragraph-body1 small-dot">
                <li>
                  若開戶申請審核通過成功開戶，則本次申請文件將作為您留存於本行之連絡資訊，本行日後將以本次更新成功之連絡資訊與您連繫。
                </li>
                <li>
                  若開戶申請審核未通過，則本次申請文件將不會更新至您原先留存於本行資料，如您仍有更新連絡資訊之需求，請另向本行提出申請，謝謝。
                </li>
              </ul>
            </div>
          </div>
        </div>
      </template>
      <template #footer>
        <div class="item-group-landscape dialog-container">
          <Button outlined @click="goBackToModify">取消</Button>
          <Button @click="confirmContactInfo"> 確認送出 </Button>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, reactive, inject, onMounted, nextTick, watch } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { toFullWidth, toHalfWidth } from "@/utils/commonUtils";
import { formatNumber } from "@/utils/formatUtils";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import {
  isOnlyChinese,
  isOnlyNumber,
  isOnlyChineseNumber,
} from "@/utils/verificationUtils";

// Pinia
const userInfoStore = useUserInfoStore();
const contactData = userInfoStore.contactData;
const personalData = userInfoStore.personalData;
const { setContactData } = userInfoStore;

// inject
const pageType = inject("pageType");
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const goToStep = inject("goToStep", () => {});

const openConfirmDialog = ref(false);

const { getCityList, getTownList, getLocalUnits, areaCodeList } =
  useConstantsStore();
const isOnMounted = ref(false);
onMounted(() => {
  if (contactData.registeredCity) {
    updateRegisteredTownList(contactData.registeredCity);
  }
  if (contactData.mailingCity) {
    updateMailingTownList(contactData.mailingCity);
  }
  if (contactData.registeredDistrict) {
    updateRegisteredZipCode(contactData.registeredDistrict);
  }
  if (contactData.mailingDistrict) {
    updateMailingTownZipCode(contactData.mailingDistrict);
  }
  // 若同戶籍地已勾選時，進入頁面預設disabled欄位
  if (contactData.isSameAddr.length === 1) {
    errors.mailingZipCode.type = "disabled";
    errors.mailingCity.type = "disabled";
    errors.mailingDistrict.type = "disabled";
    errors.mailingAddress.type = "disabled";
  }

  isOnMounted.value = true;
});

const checkboxItems = [
  {
    key: "sameAddr",
    text: "同戶籍地",
    disabled: false,
    error: false,
  },
];

const errors = reactive({
  areaCode: {
    type: "default",
    message: "",
    valid: true,
    validator: () => validatePhoneRelation(),
  },
  telephone: {
    type: "default",
    message: "",
    valid: true,
    validator: () => validatePhoneRelation(),
  },
  extensionNumber: {
    type: "default",
    message: "",
    valid: true,
    validator: () => validatePhoneRelation(),
  },
  registeredZipCode: {
    type: "default",
    message: "",
    valid: true,
    validator: () => true,
  },
  registeredCity: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(contactData.registeredCity) || "",
  },
  registeredDistrict: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(contactData.registeredDistrict) || "",
  },
  registeredLocalUnitsName: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(contactData.registeredLocalUnitsName) || "",
      () => validationChinese("registeredLocalUnitsName") || "請輸入中文",
    ],
  },
  registeredLocalUnits: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(contactData.registeredLocalUnits) || "",
  },
  registeredNeighborhood: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(contactData.registeredNeighborhood) || "",
      () => validationNumber("registeredNeighborhood") || "請輸入數字",
    ],
  },
  registeredAddress: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(contactData.registeredAddress) || "請輸入戶籍地址",
      () => !validationAddress("registeredAddress") || "請輸入中文住址",
    ],
  },
  mailingZipCode: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(contactData.mailingZipCode) || "", () => true],
  },
  mailingCity: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(contactData.mailingCity) || "",
  },
  mailingDistrict: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(contactData.mailingDistrict) || "",
  },
  mailingAddress: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(contactData.mailingAddress) || "請輸入通訊地址",
      () => !validationAddress("mailingAddress") || "請輸入中文住址",
    ],
  },
});

const validationPhone = (item) => {
  // 使用 formatNumber 直接過濾輸入，只保留數字
  if (contactData[item]) {
    const formattedValue = formatNumber(contactData[item]);
    // 如果格式化後的值與原值不同，更新值
    if (formattedValue !== contactData[item]) {
      contactData[item] = formattedValue;
    }
  }

  // 進行區碼和電話號碼的互相驗證
  validatePhoneRelation();
};

const validatePhoneRelation = () => {
  const { areaCode, telephone, extensionNumber } = contactData;

  const hasAreaCode = !!areaCode?.value;
  const hasTelephone = !!telephone;
  const hasExtension = !!extensionNumber;

  const setError = (field, type, message) => {
    errors[field].type = type;
    errors[field].message = message;
  };

  // 預設全部清除錯誤
  setError("areaCode", "default", "");
  setError("telephone", "default", "");
  setError("extensionNumber", "default", "");

  // 情況 1 & 2: 區碼 + 電話 或 區碼 + 電話 + 分機 → OK
  if (hasAreaCode && hasTelephone) return true;

  // 情況 3: 只有區碼
  if (hasAreaCode && !hasTelephone) {
    setError("telephone", "error", "請輸入電話號碼");
    return false;
  }

  // 情況 4: 只有電話號碼
  if (!hasAreaCode && hasTelephone) {
    setError("areaCode", "error", "請輸入區碼");
    return false;
  }

  // 情況 5: 只有分機
  if (!hasAreaCode && !hasTelephone && hasExtension) {
    setError("areaCode", "error", "請輸入區碼");
    setError("telephone", "error", "請輸入電話號碼");
    return false;
  }

  // 情況 6: 三個都沒填 → OK（已預設清除錯誤）
  return true;
};
const registeredTownList = ref([]);
const mailingTownList = ref([]);

const updateRegisteredTownList = (item) => {
  if (isOnMounted.value) {
    contactData.registeredZipCode = null;
    contactData.registeredDistrict = null;
  }
  registeredTownList.value = getTownList(item.value);
  handleRegisteredUpdate("registeredCity");
};

const updateRegisteredZipCode = (item) => {
  contactData.registeredZipCode = item.value;
  handleRegisteredUpdate("registeredDistrict");
};

const updateMailingTownZipCode = (item) => {
  contactData.mailingZipCode = item.value;
  updateError(errors, "mailingDistrict");
};

const updateMailingTownList = (item) => {
  if (isOnMounted.value) {
    contactData.mailingZipCode = null;
    contactData.mailingDistrict = null;
  }
  mailingTownList.value = getTownList(item.value);
  updateError(errors, "mailingCity");
};

const syncAddressFromRegistered = () => {
  contactData.mailingZipCode = contactData.registeredZipCode;
  //通訊城市
  contactData.mailingCity = contactData.registeredCity;
  //通訊行政區
  contactData.mailingDistrict = contactData.registeredDistrict;
  //通訊里鄉鎮名稱
  contactData.mailingLocalUnitsName = contactData.registeredLocalUnitsName;
  //通訊里鄉鎮單位
  contactData.mailingLocalUnits = contactData.registeredLocalUnits;
  //通訊鄰
  contactData.mailingNeighborhood = contactData.registeredNeighborhood;
  //通訊地址
  contactData.mailingAddress = contactData.registeredAddress;
  nextTick(() => {
    // 同戶籍地勾選時，disabled欄位
    errors.mailingZipCode.type = "disabled";
    errors.mailingCity.type = "disabled";
    errors.mailingDistrict.type = "disabled";
    errors.mailingAddress.type = "disabled";
  });
};

const handleRegisteredUpdate = (item) => {
  //如果有勾選，通訊地址一直都跟戶籍地址相通
  if (contactData.isSameAddr.length) {
    syncAddressFromRegistered();
  }
  updateError(errors, item);
};

const handleSelectedCheckbox = (checkbox) => {
  //通訊地址和戶籍地址一樣
  if (checkbox[0]?.disabled !== undefined) {
    syncAddressFromRegistered();
  } else {
    contactData.isSameAddr = [];
    errors.mailingZipCode.type = "default";
    errors.mailingCity.type = "default";
    errors.mailingDistrict.type = "default";
    errors.mailingAddress.type = "default";
  }
};

const openConfirmInformationDialog = () => {
  openConfirmDialog.value = true;
};

// 重複手機彈窗返回修改按鈕
const goBackToModify = () => {
  openConfirmDialog.value = false;
};

// 重複手機彈窗確認按鈕
const confirmContactInfo = () => {
  openConfirmDialog.value = false;
  userInfoStore.setStepStatus({ ContactInfoForm: "Y" });
  pageType.value === "modify" ? goToStep(5, "normal") : goNext(2);
};

// 鄰 轉全形字元
const formatRegisteredNeighborhood = () => {
  handleRegisteredUpdate("registeredNeighborhood"),
    setContactData({
      registeredNeighborhood: toFullWidth(contactData.registeredNeighborhood),
    });
};

// 戶籍地址 轉全形字元
const formatRegisteredAddress = () => {
  handleRegisteredUpdate("registeredAddress"),
    setContactData({
      registeredAddress: toFullWidth(contactData.registeredAddress),
    });
};

// 通訊地址 轉全形字元
const formatMailingAddress = () => {
  updateError(errors, "mailingAddress");
  setContactData({ mailingAddress: toFullWidth(contactData.mailingAddress) });
};

watch(
  () => [contactData.registeredLocalUnitsName],
  () => handleRegisteredUpdate("registeredLocalUnitsName")
);
watch(
  () => [contactData.registeredLocalUnits],
  () => handleRegisteredUpdate("registeredLocalUnits")
);

//中文地址驗證
const validationAddress = (item) => {
  const halfStr = toHalfWidth(contactData[item]);
  return !isOnlyChineseNumber(halfStr);
};

//限中文驗證
const validationChinese = (item) => {
  const halfStr = toHalfWidth(contactData[item]);
  return isOnlyChinese(halfStr);
};

//限數字驗證
const validationNumber = (item) => {
  const halfStr = toHalfWidth(contactData[item]);
  return isOnlyNumber(halfStr);
};

const cifDataCheck = () => {
  if (personalData.hasCif === "N") return true;
  const fullRegisteredAddress =
    (contactData.registeredZipCode || "") +
    " " +
    (contactData.registeredCity.label || "") +
    (contactData.registeredDistrict?.label || "") +
    (contactData.registeredLocalUnitsName || "") +
    (contactData.registeredLocalUnits?.label || "") +
    (contactData.registeredNeighborhood || "") +
    (contactData.registeredNeighborhood ? "鄰" : "") +
    (contactData.registeredAddress || "");
  const checks = [
    [contactData.cifCheckData.emailAddress, contactData.email], // email比對
    [
      contactData.cifCheckData.contactPhoneNo,
      `${contactData.areaCode?.value}-${contactData.telephone}-${contactData.extensionNumber}`,
    ], // 通訊電話比對
    [contactData.cifCheckData.registerAdd1, fullRegisteredAddress], // 戶籍地址1比對
    [
      contactData.cifCheckData.contactAddr1,
      `${contactData.mailingCity.label}${contactData.mailingDistrict.label}${contactData.mailingAddress}`,
    ], // 通訊地址比對
  ];
  return checks.every(([a, b]) => a === b);
};

const handleSubmit = async () => {
  if (contactData.isSameAddr.length) {
    syncAddressFromRegistered();
  }

  // 欄位驗證
  const formValid = validateInputs(errors);

  // 檢查電話號碼的關聯性
  validatePhoneRelation();

  if (formValid) {
    if (cifDataCheck()) {
      userInfoStore.setStepStatus({ ContactInfoForm: "Y" });
      pageType.value === "modify" ? goToStep(5, "normal") : goNext(2);
    } else {
      openConfirmInformationDialog();
    }
  } else {
    userInfoStore.setStepStatus({ ContactInfoForm: "N" });
    await nextTick();
    scrollToFirstError();
  }
};
</script>

<style scoped>
.button {
  max-width: 100%;
}

.big-dot li::marker {
  font-size: 15px;
}

.eight-chars-width {
  width: 50%;
}

.four-chars-width {
  width: 31%;
  min-width: 90px;
}
.two-chars-width {
  width: 22%;
  min-width: 90px;
}

.font-weight-700 {
  font-weight: 700;
}
.heading-h4 {
  text-align: center;
}
.paragraph-body1-EN {
  text-align: left;
}
.paragraph-body1 {
  text-align: left;
}

.small-dot li::marker {
  font-size: 13px;
}
</style>
