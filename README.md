## 專案開發說明（Project Setup Guide）

**本專案為 Vue CLI 架構，配合內部 Azure CI/CD、自動化部署、Nginx 代理與統一化開發規範，請務必依照以下說明進行開發與測試。**

---

## 一、環境需求

##### Node.js 版本

- [Node-v22.13.1](http://10.75.202.64:3000/PFSP/Document/src/branch/master/FE_Tools/nodejs)

##### 內部相關文件位置

- [node_modules_20251128](http://10.75.202.64:3000/PFSP/Document/src/branch/master/FE_Tools/AOA_FE)

---

## 二、開發環境啟動

```bash
npm run serve
npm run sit
npm run uat
npm run prodiction
```

##### 限制 port 號

- 8080(**預設**)
- 3000(**如果被占用改用這個**)

---

## 三、Nginx 設定

如果有要讀取來自後端的條款，在自己本地開發的時候需要使用 `Nginx` 反向代理

- nginx 設定路徑: `nginx\conf\pdf.conf`

---

## 四、Build 打包規範

##### CI/CD

本專案已建置 **Azure CI/CD** 自動化佈署流程，只需將本地分支推送到 Azure 的以下環境：

- **SIT**
- **UAT**
- **PROD**

Azure Pipeline 會自動完成佈署，一般情況下不需要手動操作。

##### 手動打包指令

若有特殊需求需手動打包，請使用以下指令：

```bash
# SIT 環境
npm run build:sit

# UAT 環境
npm run build:uat

# PROD 環境
npm run build:production
```

如果有 merge 到 SIT 或是 UAT 記得要去 [測試環境程式更新情況](https://pwsps01.bank.corp.yuanta.com/sites/edp/_layouts/15/WopiFrame2.aspx?sourcedoc=%7B3e91d63d-8cde-438a-8d33-c045d11a00e9%7D&action=edit&source=http%3A%2F%2Fpwsps01%2Ebank%2Ecorp%2Eyuanta%2Ecom%2Fsites%2Fedp%2FAP_9%2FForms%2FAllItems%2Easpx%3FRootFolder%3D%252Fsites%252Fedp%252FAP%255F9%252F%25E5%2585%25B6%25E4%25BB%2596%252F%25E6%25B8%25AC%25E8%25A9%25A6%25E7%2592%25B0%25E5%25A2%2583%25E7%25A8%258B%25E5%25BC%258F%25E6%259B%25B4%25E6%2596%25B0%25E6%2583%2585%25E6%25B3%2581%26FolderCTID%3D0x0120008DB7A354573866428DF869026E5EBB18%26View%3D%257BB2ADA86F%252DFE85%252D4D2F%252D9028%252D57EF724AB09D%257D) 更新

---

## 五、vsCode 統一設定(setting.json)

##### 設定檔位置

```bash
.vscode/setting.json
```

請務必統一 **VSCode 設定格式**，以保持一致的 **prettier** 代碼風格。

##### 自動格式化

若需要重新格式化專案，請執行以下指令:

```bash
npm run format
```

會幫你自動格式以下所有檔案類型:

- .js
- .ts
- .vue
- .json
- .css
- .scss
- .md

## 六、site map

#### site-map 結構

```bash
/:domain/:product/:feature
```

依照 ecntr 原目錄的大方向去分類

#### apply（鑽金貸）

| 大分類(domain) | 小分類(product) | 子模組(feature)      | 資料路徑                          | 對應畫面中文名稱 |
| -------------- | --------------- | -------------------- | --------------------------------- | ---------------- |
| apply          | crl             | common/c3            | `/apply/crl/common/c3`            | C3               |
| apply          | crl             | loan/homePage        | `/apply/crl/loan/homePage`        | 元氣循環貸       |
| apply          | crl             | loan/creditLoanApply | `/apply/crl/loan/creditLoanApply` | 申請專案信貸     |
| apply          | crl             | loan/onlineComfirm   | `/apply/crl/loan/onlineComfirm`   | 線上貸款條件確認 |
| apply          | crl             | apply                | `/apply/crl/apply`                | 申請信貸         |
| apply          | crl             | attach               | `/apply/crl/attach`               | 線上補件         |
| apply          | crl             | sign                 | `/apply/crl/sign`                 | 線上對保         |
| apply          | crl             | status               | `/apply/crl/status`               | 進度查詢         |
| apply          | crl             | doc-query            | `/apply/crl/doc-query`            | 資料查閱         |
| apply          | crl             | contract-query       | `/apply/crl/contract-query`       | 契約書查閱       |
| apply          | mrtg            | apply                | `/apply/mrtg/apply`               | 申請房貸         |
| apply          | mrtg            | attach               | `/apply/mrtg/attach`              | 房貸線上補件     |
| apply          | mrtg            | status               | `/apply/mrtg/status`              | 房貸進度查詢     |
| apply          | auto            | apply                | `/apply/auto/apply`               | 申請車貸         |
| apply          | auto            | attach               | `/apply/auto/attach`              | 車貸線上補件     |
| apply          | auto            | status               | `/apply/auto/status`              | 車貸進度查詢     |
| apply          | labor           | apply                | `/apply/labor/apply`              | 勞工紓困補貼申請 |
| apply          | labor           | status               | `/apply/labor/status`             | 勞工紓困進度查詢 |

#### open（線上開戶 AOA）

| 大分類(domain) | 小分類(product) | 子模組(feature) | 資料路徑                    | 對應畫面中文名稱   |
| -------------- | --------------- | --------------- | --------------------------- | ------------------ |
| open           | aoa             | homepage        | `/open/aoa/homepage`        | 開戶首頁           |
| open           | aoa             | digitalAccount  | `/open/aoa/digitalAccount`  | 數位升級一般戶     |
| open           | aoa             | digitalApply    | `/open/aoa/digitalApply`    | 數位帳戶申請       |
| open           | aoa             | personalAccount | `/open/aoa/personalAccount` | 個人存款戶預約開戶 |
| open           | aoa             | salaryAccount   | `/open/aoa/salaryAccount`   | 薪轉預約開戶       |

#### card（鑽金卡）

| 大分類(domain) | 小分類(product) | 子模組(feature)     | 資料路徑                            | 對應畫面中文名稱   |
| -------------- | --------------- | ------------------- | ----------------------------------- | ------------------ |
| card           | credit          | apply               | `/card/credit/apply`                | 申請信用卡         |
| card           | credit          | attach              | `/card/credit/attach`               | 信用卡線上補件     |
| card           | credit          | activate            | `/card/credit/activate`             | 線上開卡           |
| card           | benefit         | airport-reservation | `/card/benefit/airport-reservation` | 機場接送線上預約   |
| card           | benefit         | roaming-reservation | `/card/benefit/roaming-reservation` | 海外上網線上預約   |
| card           | payment         | pay-bill            | `/card/payment/pay-bill`            | 繳信用卡款         |
| card           | payment         | autopay-setting     | `/card/payment/autopay-setting`     | 自動扣繳設定       |
| card           | credit          | revolving-plan      | `/card/credit/revolving-plan`       | 長期循環轉換方案   |
| card           | installment     | single              | `/card/installment/single`          | 單筆消費分期       |
| card           | installment     | bill                | `/card/installment/bill`            | 當月帳單分期       |
| card           | installment     | detail              | `/card/installment/detail`          | 分期明細查詢       |
| card           | installment     | agreement           | `/card/installment/agreement`       | 分期付款同意書     |
| card           | advance         | apply               | `/card/advance/apply`               | 預借現金申請       |
| card           | advance         | pin                 | `/card/advance/pin`                 | 預借現金密碼函申請 |
| card           | limit           | temp                | `/card/limit/temp`                  | 臨時額度調整       |
| card           | limit           | permanent           | `/card/limit/permanent`             | 永久額度調整       |
| card           | limit           | permanent-attach    | `/card/limit/permanent-attach`      | 永久額度調整補件   |

#### deposit（存款）

| 大分類(domain) | 小分類(product) | 子模組(feature)               | 資料路徑                                          | 對應畫面中文名稱        |
| -------------- | --------------- | ----------------------------- | ------------------------------------------------- | ----------------------- |
| deposit        | setting         | debit-open-setting            | `/deposit/setting/debit-open-setting`             | 晶片金融卡－開卡設定    |
| deposit        | setting         | debit-non-registered-transfer | `/deposit/setting/debit-non-registered-transfer`  | 非約定轉帳設定          |
| deposit        | setting         | debit-registered-account      | `/deposit/setting/debit-registered-account`       | 臺幣約定轉入帳號        |
| deposit        | setting         | securities-autodebit          | `/deposit/setting/securities-autodebit`           | 證券委託扣款約定及取消  |
| deposit        | setting         | mobile-collection             | `/deposit/setting/mobile-collection`              | 手機門號收款設定        |
| deposit        | reservation     | fx-savings-special            | `/deposit/reservation/fx-savings-special`         | 臺外幣活存優惠專案約定  |
| deposit        | reservation     | time-deposit-auto-transfer    | `/deposit/reservation/time-deposit-auto-transfer` | 定期定額轉存約定（ACH） |
| deposit        | apply           | close-account-twd             | `/deposit/apply/close-account-twd`                | 帳戶結清銷戶－臺幣      |
| deposit        | apply           | close-account-fx              | `/deposit/apply/close-account-fx`                 | 帳戶結清銷戶－外幣      |
| deposit        | statement       | apply                         | `/deposit/statement/apply`                        | 綜合對帳單－申請暨變更  |
| deposit        | statement       | reissue                       | `/deposit/statement/reissue`                      | 綜合對帳單－對帳單補寄  |

#### wealth（財富管理）

| 大分類(domain) | 小分類(product) | 子模組(feature) | 資料路徑                            | 對應畫面中文名稱   |
| -------------- | --------------- | --------------- | ----------------------------------- | ------------------ |
| wealth         | kyc             | main            | `/wealth/kyc`                       | 投資風險評量       |
| wealth         | trust           | opening         | `/wealth/trust-opening`             | 信託開戶           |
| wealth         | trust           | consent         | `/wealth/trust-consent`             | 同意暨終止信託推介 |
| wealth         | agreement       | franklin        | `/wealth/online-agreement/franklin` | 富蘭克林同意書     |
| wealth         | agreement       | allianz         | `/wealth/online-agreement/allianz`  | 貝萊德同意書       |
| wealth         | crs             | main            | `/wealth/crs`                       | CRS 線上聲明       |

#### digital（數位金融）

| 大分類(domain) | 小分類(product) | 子模組(feature) | 資料路徑                   | 對應畫面中文名稱 |
| -------------- | --------------- | --------------- | -------------------------- | ---------------- |
| digital        | ebank           | apply           | `/digital/ebank-apply`     | 申請網銀         |
| digital        | ebank           | reset           | `/digital/ebank-reset`     | 重設網銀         |
| digital        | fast-id         | main            | `/digital/fast-id`         | 元大 Fast-ID     |
| digital        | line            | main            | `/digital/line`            | LINE 官方帳號    |
| digital        | personalization | main            | `/digital/personalization` | 個人化服務       |

#### profile（個人資料變更）

| 大分類(domain) | 小分類(product) | 子模組(feature) | 資料路徑                 | 對應畫面中文名稱 |
| -------------- | --------------- | --------------- | ------------------------ | ---------------- |
| -------        | ------          | -------------   | ------------------------ | ---------------- |
| profile        | info            | personal-info   | `/profile/personal-info` | 變更個人資料     |
| profile        | email           | main            | `/profile/email`         | 變更電子郵件     |
