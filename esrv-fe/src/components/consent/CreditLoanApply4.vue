<template>
  <!-- 我已詳閱並同意「元大銀行蒐集個人資料應告知事項」。 -->
  <div class="inner-card-body">
    <div class="title">元大銀行蒐集個人資料應告知事項</div>
    <div class="content">
      <div>
        <table>
          <thead>
            <tr>
              <th class="th-bottom" colspan="2">特定目的說明</th>
            </tr>
            <tr>
              <th class="th-right">業務特定目的及代號</th>
              <th>共通特定目的及代號</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="td-right">
                022外匯業務067信用卡、現金卡、轉帳卡或電子票證業務082借款戶與存款戶存借作業綜合管理
                088核貸與授信業務 106授信業務 154徵信
                181其他經營合於營業登記項目或組織章程所定之業務
              </td>
              <td>
                040行銷059金融服務業依法令規定及金融監理需要，所為之蒐集處理及利用060金融爭議處理063非公務機關依法定義務所進行個人資料之蒐集處理及利用069契約、類似契約或其他法律關係管理之事務090消費者、客戶管理與服務091消費者保護098商業與技術資訊104帳務管理及債權交易業務136資(通)訊與資料庫管理137資通安全與管理157調查、統計與研究分析182其他諮詢與顧問服務
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div>
        二、姓名、身分證統一編號、性別、出生年月日、通訊方式及其他詳如相關業務申請書或契約書之內容，並以本行與您往來之相關業務、帳戶或服務及自您或第三人處所(例如：通匯行、財團法人金融聯合徵信中心、財團法人聯合信用卡處理中心、財團法人保險事業發展中心、承保授信案不動產擔保物之住宅╱商業火險之保險機構、台灣票據交換所、財金資訊股份有限公司、信用保證機構、信用卡國際組織、收單機構暨特約商店等)實際蒐集之個人資料為準。
      </div>
      <div>
        三、資料利用期間、地區、對象及方式：
        <p>
          •
          期間：特定目的存續期間，或依相關法令所定(例如：銀行法等)，或因執行本業務所必須之保存期間或依本業務契約就資料之保存所定之保存年限(以孰後屆至者為準)。
        </p>
        <p>• 地區：下揭利用對象之國內及國外所在地。</p>
        <p>• 對象：</p>
        <p>(1)本行及受本行委託處理事務之委外機構。</p>
        <p>(2)依法令規定利用之機構(例如：本行所屬金融控股公司暨其子公司等)。</p>
        <p>
          (3)其他業務相關之機構(例如：通匯行、財團法人金融聯合徵信中心、財團法人聯合信用卡處理中心、財團法人保險事業發展中心、承保授信案不動產擔保物之住宅╱商業火險之保險機構、台灣票據交換所、財金資訊股份有限公司、信用保證機構、信用卡國際組織、收單機構暨特約商店等)。
        </p>
        <p>(4)依法有權機關或金融監理機關。</p>
        <p>
          (5)您所同意之對象(例如：本行共同行銷或交互運用客戶資料之公司、與本行合作推廣業務之公司等)。
        </p>
        <p>
          • 方式：符合個人資料相關法令以自動化機器或其他非自動化之利用方式。
        </p>
      </div>
      <div>
        四、您得依法令及本行指定之方式及程序，行使下列權利：
        <p>
          • 得向本行查詢、請求閱覽或請求製給複製本，而本行得酌收必要成本費用。
        </p>
        <p>• 得向本行請求補充或更正，惟請您應為適當之釋明。</p>
        <p>
          •
          得向本行請求停止蒐集、處理或利用及請求刪除，惟本行因執行業務所必須者，得不依您的請求為之。
        </p>
      </div>
      <div>
        五、您如未將申請本業務或服務所需之個人資料提供予本行，將無法享有本行所提供之服務。
      </div>
      <div>
        六、您得隨時透過電話(免費客服專線0800-688-168)、電子郵件(service@yuanta.com)或親臨本行各營業單位，表示拒絕接受行銷。
      </div>
      <div>
        七、對於本告知事項內容有任何不清楚的地方，請您隨時向本行客服人員詢問，我們將立即為您詳細解說。
      </div>
    </div>
  </div>
</template>

<script setup></script>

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
