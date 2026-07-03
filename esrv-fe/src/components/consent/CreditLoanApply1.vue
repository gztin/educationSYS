<template>
  <!-- 我已詳閱並同意「金融控股公司暨各子公司間資料運用同意條款」、「聲明事項」、「元大銀行響應聯合國永續發展目標聲明事項」。 -->
  <div class="inner-card-body">
    <div class="title">金融控股公司暨各子公司間資料運用同意條款</div>
    <div class="content">
      <div>
        一、申請人瞭解貴行基於金融控股公司法第43條得將申請人姓名及地址於元大金融控股股份有限公司及其所屬各子公司間為建檔、揭露、轉介或交互運用。
      </div>
      <div>
        <span>二、申請人</span>
        <template v-for="radio in radioItems" :key="radio.key">
          <label class="radio-label">
            <input
              type="radio"
              class="radio"
              :checked="props.modelValue === radio.value"
              :value="radio.value"
              @change="onChange(radio.value)"
            />
            <span>{{ radio.name }}</span>
          </label>
        </template>
        <span
          >(未勾選即視為不同意)
          姓名及地址以外之個人資料(包括出生年月日、身分證統一編號、電話、帳務、信用、投資與保險等相關資料)，貴行得為行銷之目的，提供予貴行所屬之元大金融控股股份有限公司及其所屬各子公司為建檔、揭露、轉介或交互運用。</span
        >
      </div>
      <div>
        三、申請人個人資料如有變更，可隨時通知貴行修正變更資料，並得隨時透過貴行提供之服務管道(例如客服電話0800-688-168)或以書面通知停止就申請人個人資料之交互運用(含蒐集、處理及利用)。
      </div>
      <div>
        四、元大金融控股股份有限公司所屬之子公司包括元大證券股份有限公司、元大人壽保險股份有限公司、元大期貨股份有限公司、元大證券投資信託股份有限公司及元大國際保險經紀人股份有限公司。日後若有增刪，將於元大金融控股股份有限公司網站公告，並於相關子公司營業處所內明顯位置公告。
      </div>
    </div>
  </div>
  <div class="inner-card-body">
    <div class="title">聲明事項</div>
    <div class="content">
      <div>
        一、申請人聲明本申請書所載內容及所提供之證明文件均屬事實，並瞭解及同意貴行、貴行所屬之金融控股公司及其依金融控股公司法規定所控制之子公司、財團法人金融聯合徵信中心、財團法人中小企業信用保證基金、台灣票據交換所、財金資訊股份有限公司及主管機關指定之機構暨往來之金融機構或上述機構之會員，依其營業登記項目、章程或法令許可範圍等特定目的內，得蒐集、利用、處理及交換個人資料(包含但不限於融資租賃交易等相關資訊)，並同意貴行得將之提供予其委任處理營業相關事務或依法合作之人，由其於處理事務範圍內進行處理及利用，並依法令規定保守秘密。
      </div>
      <div>
        二、申請人瞭解及同意貴行於辦理授信業務之目的範圍內，得經由財團法人金融聯合徵信中心介接查詢申請人於臺灣證券交易所股份有限公司之證券授信業務相關負面資料，並同意該公司及財團法人金融聯合徵信中心得蒐集處理及利用包含個人資料之查詢紀錄。財團法人金融聯合徵信中心於介接服務目的完成後將停止處理及利用前揭證券授信業務負面資料。
      </div>
      <div>
        三、申請人瞭解並同意貴行得將申請人填載於本申請書之戶籍地址、通訊地址、電話及e-mail用於更新申請人先前留存於貴行之客戶基本資料。
      </div>
      <div>
        四、申請人瞭解貴行受理本案之申請，並不表示貴行即有撥貸之義務，貴行有依相關規定自行決定是否核准本項貸款及核貸金額、利率之權利，申請人同意以貴行核給之金額為準，申請人等無須再重新填寫申請書。
      </div>
      <div>
        五、申請人同意不論核貸與否，貴行毋需退還申請本貸款所附之申請書及相關文件。
      </div>
      <div>
        六、申請人同意貴行於本貸款撥款時，得向財團法人金融聯合徵信中心查詢申請人於全體金融機構之無擔保債務(包含信用卡、現金卡及信用貸款)歸戶後之總餘額，倘該總餘額除以貴行認列申請人之平均月收入超逾22倍時，貴行保留本貸款撥款與否之權利。
      </div>
      <div>
        七、申請人同意貴行得以電話行銷貴行之存款、各類放款、信用卡、保險及投資理財等金融產品。
      </div>
      <div>
        八、申請人得隨時向貴行提出停止電話行銷之要求，其方式及管道包括但不限於：(1)電話行銷受話時。(2)透過客戶服務中心電話(02)2182-1988、0800-688-168。(3)透過元大銀行官方網站、電子郵件(service@yuanta.com)或親臨貴行各營業單位。
      </div>
      <div>
        九、申請人業已詳閱並聲明已清楚瞭解本申請書所載「元大銀行蒐集個人資料應告知事項」、「金融控股公司暨各子公司間資料運用同意條款」及本「聲明事項」之內容。
      </div>
      <div>此 致 元大商業銀行股份有限公司</div>
    </div>
  </div>
  <div class="inner-card-body">
    <div class="title">元大銀行響應聯合國永續發展目標聲明事項</div>
    <div class="content">
      <div>
        本行為響應聯合國永續發展目標(SDGs)，致力提升客戶氣候變遷意識，至盼申請人與本行攜手共同善盡社會責任，於追求業務經營發展與獲利同時，關注環境保護、社會公益及公司治理等議題，支持綠色產業及低碳轉型，提倡人權保障並致力於社會公益，呼籲申請人向本行申請之貸款，其資金使用用途應避免對環境及社會造成重大負面影響，倘申請人之行為對於環境保護或社會造成負面影響，應配合於主管機關要求之期限內進行改善，以共同落實企業責任，為減緩與調適氣候變遷一起努力。
      </div>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(["update:modelValue"]);

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
});

const radioItems = [
  {
    key: "radio1",
    name: "同意",
    value: "radio1",
  },
  {
    key: "radio2",
    name: "不同意",
    value: "radio2",
  },
];

const onChange = (value) => {
  emit("update:modelValue", value);
};
</script>

<style scoped>
.radio-label {
  display: inline-flex;
  align-items: center;
  color: var(--error-color);
  line-height: 17px;
  vertical-align: text-top;
  pointer-events: none;
}
.radio {
  appearance: none;
  width: 1rem;
  height: 1rem;
  border: 1px solid var(--error-color);
  border-radius: 50%;
  position: relative;
  cursor: pointer;
  margin-top: 0px;
  margin-bottom: 0px;
  pointer-events: initial;
}
.radio:checked::after {
  content: "";
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: var(--error-color);
  position: absolute;
  left: 0.2rem;
  top: 0.2rem;
}
.inner-card-body {
  background-color: var(--field-color);
  margin: 16px 32px 8px 32px;
  padding: 16px; /* 左右32px的内边距 */
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.inner-card-body .title {
  font-weight: 600;
  line-height: 24px;
}
.inner-card-body .content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.inner-card-body .content > div,
.inner-card-body .content > div > p {
  margin: 0px;
  line-height: 24px;
}
table {
  border-collapse: collapse;
  background: var(--white-color);
  table-layout: fixed;
}
th,
td {
  position: relative;
  width: 50%;
  padding: 15px;
  word-wrap: break-word;
  vertical-align: top;
}
th {
  background-color: var(--disabled-border-color);
  font-weight: 600;
  text-align: center;
}
td {
  text-align: left;
}
.th-bottom::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 10px;
  width: calc(100% - 20px);
  border-bottom: 1px solid var(--white-color);
}
.th-right::after {
  content: "";
  position: absolute;
  right: 0;
  top: 5%;
  height: 90%;
  border-right: 1px solid var(--white-color);
}
.td-right::after {
  content: "";
  position: absolute;
  right: 0;
  top: 10px;
  height: calc(100% - 20px);
  border-right: 1px solid var(--disabled-border-color);
}
</style>
