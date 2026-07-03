<template>
  <div v-if="visible">
    <!-- Phone view -->
    <!-- 臨櫃預約開戶 reminderType === 1 -->
    <div v-if="isPhone" class="reminder">
      <div
        v-if="!isExpanded"
        @click="toggleReminder"
        class="paragraph-body2-Link item-group"
      >
        <div>貼心提醒</div>
        <img src="@/assets/images/arrows/down-primary.svg" alt="down" />
      </div>
      <div class="paragraph-body2">
        <div :class="{ blurred: !isExpanded }">
          <ol class="no-indent">
            <li>{{ baseContent[0].parts[0].text }}</li>
            <li
              v-for="(item, idx) in extraContent"
              :key="idx"
              :style="{ whiteSpace: 'pre-wrap' }"
              v-show="isExpanded"
            >
              <template v-for="(part, pIdx) in item.parts" :key="pIdx">
                <component
                  :is="part.tag"
                  :href="part.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  :style="{
                    marginLeft: `${(part.indent || 0) * 20}px`,
                    display: part.block ? 'block' : '',
                  }"
                >
                  {{ part.text }}
                </component>
              </template>
            </li>
          </ol>
        </div>
      </div>
    </div>

    <!-- PC and pad view -->
    <div v-if="!isPhone" class="reminder paragraph-body2">
      <div>貼心提醒</div>
      <ol class="no-indent">
        <li
          v-for="(item, idx) in allContent"
          :key="idx"
          :style="{ whiteSpace: 'pre-wrap' }"
        >
          <template v-for="(part, pIdx) in item.parts" :key="pIdx">
            <component
              :is="part.tag"
              :href="part.href"
              target="_blank"
              rel="noopener noreferrer"
              :style="{
                marginLeft: `${(part.indent || 0) * 20}px`,
                display: part.block ? 'block' : '',
              }"
            >
              {{ part.text }}
            </component>
          </template>
        </li>
      </ol>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import { useViewStateStore } from "@/stores/viewState";

// pinia
const viewStateStore = useViewStateStore();
const isPhone = ref(window.innerWidth < 768);
const isReminderVisible = ref(viewStateStore.isReminderVisible);
const reminderType = ref(viewStateStore.reminderType);
const isExpanded = ref(false);

// 貼心提醒內容資料表
const reminderContents = {
  // 臨櫃預約開戶-首頁
  1: [
    {
      parts: [
        {
          tag: "div",
          text: "完成預約開戶資料填寫後，將無法再於本系統/網頁提供查詢或變更服務，如欲修改資料，請洽開戶當日服務人員或親至分行辦理即可。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "對於開戶申請本行保留准駁與否之權利。",
          indent: 0,
          block: true,
        },
      ],
    },
  ],
  // 薪轉戶-首頁
  2: [
    {
      parts: [
        {
          tag: "div",
          text: "完成預約開戶資料填寫後，將無法再於本系統/網頁提供查詢或變更服務，如欲修改資料，請洽開戶當日服務人員或親至分行辦理即可。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "我們將依據貴公司所安排之開戶時程與地點，前往協助您完成開戶作業。開戶當日請攜帶身分證明文件、第二證件(皆正本)及開戶印鑑。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "依本行規範，未成年人開戶當日，請提供在職證明書、法定代理人(任一)之身分證影本及聯絡電話，以照會開戶事宜。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "「非本國籍之外國人」開戶當日請攜帶居留證、第二證件護照(皆正本)及開戶印鑑。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "此預約資料如逾90日(含假日)未完成開戶，則本次您所填之預約開戶資料將自動失效且不另行通知，還請您重新線上預約或親至分行辦理。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "對於開戶申請本行保留准駁與否之權利。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "戶籍地址填寫需與身分證上顯示一致，包含鄰、里。當通訊地址與戶籍地址不同，對保當日請帶相關證明文件，例如帳單或信件等。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "線上資料填寫請務必於約定開戶對保前一日完成，以確保所填資料事先傳送至本行系統。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "信託帳戶限已成年且不具美國稅務身分之客戶申請；未成年人請臨櫃辦理信託開戶。若無本行信託帳戶，可一併辦理信託新開戶(需年滿法定成年年齡)，實際是否得開立信託戶仍以當日開戶對保結果為準，特定金錢信託投資國內外有價證券贖回款、配息款等約定存入本次新開立臺外幣本人帳號，開戶對保當日現場須先填寫「客戶投資風險屬性評量(KYC)」。",
          indent: 0,
          block: true,
        },
      ],
    },
  ],
  // 線上開戶-開戶類型
  3: [
    {
      parts: [
        {
          tag: "div",
          text: "線上開戶請備妥：本人身分證、有效第二證件。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "您可於本次申請開立臺幣/外幣數位存款帳戶，並可選擇加開信託帳戶。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "為遵循FATCA及CRS法規，若具他國(臺灣以外)稅務居民身分之個人，不提供線上開戶服務。",
          indent: 0,
          block: true,
        },
      ],
    },
  ],
  // 線上開戶-金融驗證/信用卡
  4: [
    {
      parts: [
        {
          tag: "div",
          text: "以其他銀行存款帳號進行身分驗證，申請人基本資料(含身分證字號、生日、手機號碼、其他銀行存款帳號等資料)，將透過財金公司進行身分驗證等相關作業。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "存款帳號檢核必須為已參加財金資訊公司金融帳戶資訊核驗服務之金融機構，目前參與金融機構為：元大銀行、臺灣銀行、土地銀行、合作金庫、第一銀行、華南銀行、彰化銀行、上海商銀、台北富邦、國泰世華、高雄銀行、兆豐銀行、全國農業金庫、臺灣企銀、渣打銀行、台中銀行、京城銀行、匯豐(台灣)銀行、瑞興銀行、華泰銀行、新光銀行、陽信銀行、基隆一信、基隆二信、板信銀行、淡水一信、新竹一信、新竹三信、台中二信、三信商銀、彰化六信、高雄三信、花蓮一信、花蓮二信、農金資訊、聯邦銀行、遠東商銀、永豐銀行、玉山銀行、凱基銀行、星展(台灣)銀行、台新銀行、安泰銀行、中國信託、南農中心、南資中心。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "以其他銀行信用卡進行身分驗證，申請人基本資料(含身分證字號、手機號碼、生日、信用卡卡號、信用卡有效期間、卡片背面簽名欄末三碼等資料)，將透過信用卡授權轉接處理中心(聯合信用卡處理中心)傳輸至發卡機構進行身分驗證等相關作業。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "信用卡檢核必須為已參加聯合信用卡處理中心身分驗證平台之金融機構，目前參與金融機構為：元大銀行、聯邦銀行、星展(台灣)銀行、華泰銀行、三信商銀、遠東商銀、陽信銀行、兆豐銀行、台中銀行、渣打銀行、永豐銀行、安泰銀行、合作金庫、上海商銀、土地銀行、臺灣企銀、彰化銀行、臺灣銀行、高雄銀行、連線銀行(限簽帳金融卡)、將來銀行(限簽帳金融卡)。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "若您已註冊下列銀行之金融/自建Fast-ID APP並綁定行動裝置，且持有該銀行臨櫃開立之帳戶，可選擇該銀行進行快速身分認證；若無，您仍可以使用其他身分驗證方式進行認證。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "以其他銀行Fast-ID進行身分驗證，申請人基本資料(含身分證字號、生日)將透過財金公司進行身分驗證等相關作業。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "Fast-ID身分驗證機構須為已參加財金資訊公司驗證轉接中心跨機構身分驗證之金融機構，目前參與金融機構為：中國信託、玉山銀行、永豐銀行、合作金庫、兆豐銀行、第一銀行、華南銀行、新光人壽，您須已註冊並啟用所選金融機構之Fast-ID並綁定行動裝置，且擁有該金融機構臨櫃所開立的存款帳戶，於身分驗證時需授權共享您於他行所留存之資料包含「行動電話90天內異動紀錄」、「存款帳戶開戶方式」、「行動電話」、「戶籍地址」、「通訊地址」、「住家電話」、「E-mail」予本行。",
          indent: 0,
          block: true,
        },
      ],
    },
  ],
  // 線上開戶-服務功能
  5: [
    {
      parts: [
        {
          tag: "div",
          text: "若提供帳戶交詐騙集團使用。除涉嫌違反刑法幫助詐欺罪外，亦涉嫌觸犯幫助洗錢罪，得處5年以下有期徒刑。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "於開戶時已閱讀「帳戶往來暨相關服務總約定書」之「客戶重要訊息提醒」、「防範詐騙宣導、提醒事項」、「蒐集個人資料應告知事項」、「防制洗錢及打擊資恐注意事項準則」、「客戶同意遵守美國海外帳戶稅收遵循法案(FATCA)約定條款」及「帳戶往來重要內容說明書」。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "本人於貴行之帳戶間轉帳服務為線上開戶必要申請之服務。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "線上申請網路銀行、語音服務功能為轉帳類之項目。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "申請本行存款帳戶，本行須依法令規定進行資料審查，故本行保留開戶准駁與否之權利。",
          indent: 0,
          block: true,
        },
      ],
    },
  ],
  // 數存翻新-線上開戶
  6: [
    {
      parts: [
        {
          tag: "div",
          text: "線上開戶請備妥：本人身分證、有效第二證件。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "未滿18歲不提供線上開立信託帳戶服務。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "為遵循FATCA及CRS法規，若具他國(臺灣以外)稅務居民身分之個人，不提供線上開戶服務。",
          indent: 0,
          block: true,
        },
      ],
    },
  ],
  // 數存翻新-金融驗證
  7: [
    {
      parts: [
        {
          tag: "div",
          text: "以其他銀行存款帳號進行身分驗證，申請人基本資料(含身分證字號、生日、手機號碼、其他銀行存款帳號等資料)，將透過財金公司進行身分驗證等相關作業。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "存款帳號檢核必須為已參加財金資訊公司金融帳戶資訊核驗服務之金融機構，目前參與金融機構為：元大銀行、臺灣銀行、土地銀行、合作金庫、第一銀行、華南銀行、彰化銀行、上海商銀、台北富邦、國泰世華、高雄銀行、兆豐銀行、全國農業金庫、臺灣企銀、渣打銀行、台中銀行、京城銀行、匯豐(台灣)銀行、瑞興銀行、華泰銀行、新光銀行、陽信銀行、基隆一信、基隆二信、板信銀行、淡水一信、新竹一信、新竹三信、台中二信、三信商銀、彰化六信、高雄三信、花蓮一信、花蓮二信、農金資訊、聯邦銀行、遠東商銀、永豐銀行、玉山銀行、凱基銀行、星展(台灣)銀行、台新銀行、安泰銀行、中國信託、南農中心、南資中心。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "以其他銀行信用卡進行身分驗證，申請人基本資料(含身分證字號、手機號碼、生日、信用卡卡號、信用卡有效期間、卡片背面簽名欄末三碼等資料)，將透過信用卡授權轉接處理中心(聯合信用卡處理中心)傳輸至發卡機構進行身分驗證等相關作業。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "信用卡檢核必須為已參加聯合信用卡處理中心身分驗證平台之金融機構，目前參與金融機構為：元大銀行、聯邦銀行、星展(台灣)銀行、華泰銀行、三信商銀、遠東商銀、陽信銀行、兆豐銀行、台中銀行、渣打銀行、永豐銀行、安泰銀行、合作金庫、上海商銀、土地銀行、臺灣企銀、彰化銀行、臺灣銀行、高雄銀行、連線銀行(限簽帳金融卡)、將來銀行(限簽帳金融卡)。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "若您已註冊下列銀行之金融/自建Fast-ID APP並綁定行動裝置，且持有該銀行臨櫃開立之帳戶，可選擇該銀行進行快速身分認證；若無，您仍可以使用其他身分驗證方式進行認證。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "以其他銀行Fast-ID進行身分驗證，申請人基本資料(含身分證字號、生日)將透過財金公司進行身分驗證等相關作業。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "span",
          text: "Fast-ID身分驗證機構須為已參加財金資訊公司驗證轉接中心跨機構身分驗證之金融機構，參與金融機構請詳見「",
          indent: 0,
          block: false,
        },
        {
          tag: "a",
          text: "財金公司官網業務說明",
          href: "https://www.fisc.com.tw/TC/Business",
          indent: 0,
          block: false,
        },
        {
          tag: "span",
          text: "」>資訊查詢業務>金融Fast-ID驗證轉接中心>金融機構，您須已註冊並啟用所選金融機構之Fast-ID並綁定行動裝置，且擁有該金融機構臨櫃所開立的存款帳戶，於身分驗證時需授權共享您於他行所留存之資料包含「行動電話90天內異動紀錄」、「存款帳戶開戶方式」、「行動電話」、「通訊地址」予本行。",
          indent: 0,
          block: false,
        },
      ],
    },
  ],
  // 數存翻新-kyc問卷頁
  8: [
    {
      parts: [
        {
          tag: "div",
          text: "為協助客戶瞭解自身理財需求及承受風險能力，本行將依客戶所填資料進行投資屬性評估。為維護客戶權益，請務必親自據實填答，以免影響評估結果。倘有不清楚本問卷內容之處，請先行洽會本行人員說明，請勿逕行填寫。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "依主管機關規定，辦理充分暸解客戶（KYC）作業程序後，依其需求並在客戶可承擔的風險承度內，提供理財業務；若客戶未符合標準時，本行得拒絕或中止提供理財服務。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "客戶得依個人需要及交易之習性與便利性，由本行人員當面或由客戶自行登入本行官網、網路銀行、行動銀行等，辦理KYC評估作業。惟自辦理KYC評估作業日起算14天內不得再辦理變更，如上述期間內仍需辦理KYC評估，請至本行各分行臨櫃辦理。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "本行辦理充分暸解客戶（KYC）作業程序所蒐集、處理與利用客戶提供之個人資料，除供評估客戶投資能力與風險承受度外，非因法令規定事由，將不會被揭露、移轉予第三人，亦不會被移做其他用途。",
          indent: 0,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "客戶聲明貴行已依個人資料保護法第８條第１項規定提供應告知之事項內容：",
          indent: 0,
          block: true,
        },
        {
          tag: "div",
          text: "(1)貴行已將「蒐集個人資料應告知事項」交付本人無誤，本人已了解其內容。",
          indent: 1,
          block: true,
        },
        {
          tag: "div",
          text: "(2)「蒐集個人資料應告知事項」內容業經貴行說明，本人已了解其內容。",
          indent: 1,
          block: true,
        },
      ],
    },
    {
      parts: [
        {
          tag: "div",
          text: "客戶經由下列方式取得本行客戶權益手冊，並已審閱且瞭解其內容而願遵守之。",
          indent: 0,
          block: true,
        },
        { tag: "div", text: "(1)由營業單位提供。", indent: 1, block: true },
        { tag: "span", text: "(2)於", indent: 1, block: false },
        {
          tag: "a",
          text: "元大銀行網站下載",
          href: "https://www.education.example.com/bank/download/list.do?download_type=2&unit_id=3",
          indent: 0,
          block: false,
        },
        { tag: "span", text: "。", indent: 0, block: false },
      ],
    },
  ],
};

const visible = computed(
  () => reminderType.value > 0 && isReminderVisible.value
);
const allContent = computed(() => reminderContents[reminderType.value] || []);
const baseContent = computed(() => allContent.value.slice(0, 1));
const extraContent = computed(() => allContent.value.slice(1));

watch(
  () => viewStateStore.isReminderVisible,
  (newVal) => {
    isReminderVisible.value = newVal;
  }
);

watch(
  () => viewStateStore.reminderType,
  (newVal) => {
    reminderType.value = newVal;
  }
);

window.addEventListener("resize", () => {
  isPhone.value = window.innerWidth < 768;
});

const toggleReminder = () => {
  isExpanded.value = !isExpanded.value;
};
</script>

<style scoped>
.reminder {
  border-radius: 16px;
  display: flex;
  flex-direction: column;
}

.no-indent {
  margin: 0;
  padding-left: 16px;
}

.blurred {
  filter: blur(0.1px);
  mask-image: linear-gradient(
    to bottom,
    rgba(240, 240, 240, 1) -50%,
    rgba(240, 240, 240, 0) 100%
  );
  pointer-events: none;
  -webkit-mask-image: linear-gradient(
    to bottom,
    rgba(240, 240, 240, 1) -50%,
    rgba(240, 240, 240, 0) 100%
  );
}

/* 手機佈局 */
@media (max-width: 767px) {
  .reminder {
    margin: 0px 24px 24px 24px;
    width: calc(100% - 32px);
  }

  .paragraph-body2-Link {
    color: var(--primary-color);
  }

  .item-group {
    align-items: center;
    display: flex;
    gap: 8px;
    justify-content: center;
  }
}

/* 平板佈局 */
@media (min-width: 768px) and (max-width: 1023px) {
  .reminder {
    margin: 0px 32px 40px 32px;
    width: 704px;
  }
}

/* 桌機佈局 */
@media (min-width: 1024px) {
  .reminder {
    margin: 0px 32px 40px 32px;
    width: 960px;
  }
}
</style>
