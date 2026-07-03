<!-- markdownlint-disable MD033 MD024 -->

# 臨櫃預約申請

> 本文件說明前端每頁(Step)流程、目前進度、未完成\待優化與測試進度
> 需求書 [內網 `ftp://ftpusr@#{ip}/ftpin/temp/廠商用/需求單/113-S-94200-00917/`]

- FSR_e113-S-94200-00917-01.docx(申請一般帳戶)
- FSR_e113-S-94200-00917-02.docx(申請薪轉帳戶)
- 目標與範疇：預約一般帳戶(成年/未成年)臨櫃開戶
- 交接文件：[docs/handover-oca.md](/docs/handover-oca.md)

- **Branches**

  - Remotes[esrv-fe/113-S-94200-00917]

## 資料流與暫存

- Draft 儲存流程定義：在入口頁完成 ID/生日檢核後即開始跳轉 step4 按下一步後即開始儲存 step1，**往後每一步驟為 檢核 => 有暫存 => OTP => 跳轉該頁面**。
- 暫存資料 API /oca/digAcctUpgradeQuery
  - 統一在 store action [aoaDataUpload](/src/stores/open/aoa/personalAccount/aoaDataUpload.js) 組合 request data
- 必填欄位：
  - `custId`：身分 ID
  - `birthday`：生日
  - `flowStep`：案件執行步驟
- 取回資料 API /oca/preOpenAccountQuery
  - 統一在 function [AccountEmailOTP](/src/views/open/aoa/personalAccount/AccountEmailOTP.vue) 操作 format 轉存 userStore
- 必填欄位：
  - `custId`：身分 ID
  - `birthday`：生日

## flowStep 跳轉路由

### 主 router：/open/oca/PreOpenAccountPersonal

| flowStep | 名稱           | Route   | 元件                                                                                   |
| -------: | -------------- | ------- | -------------------------------------------------------------------------------------- |
|        1 | 帳戶類型       | /step4  | [AccountType.vue](/src/views/open/aoa/personalAccount/AccountType.vue)                 |
|        1 | 上傳證件 1     | /step5  | [IDUpload_1.vue](/src/views/open/aoa/personalAccount/IDUpload_1.vue)                   |
|        2 | 上傳證件 2     | /step6  | [IDUpload_2.vue](/src/views/open/aoa/personalAccount/IDUpload_2.vue)                   |
|        3 | 辨識結果       | /step7  | [IDUpload_3.vue](/src/views/open/aoa/personalAccount/IDUpload_3.vue)                   |
|        4 | 個人資料       | /step8  | [DataInput_1.vue](/src/views/open/aoa/personalAccount/DataInput_1.vue)                 |
|        5 | 通訊資料       | /step9  | [DataInput_2.vue](/src/views/open/aoa/personalAccount/DataInput_2.vue)                 |
|        6 | 法定代理人資料 | /step10 | [DataInput_3.vue](/src/views/open/aoa/personalAccount/DataInput_3.vue)                 |
|        7 | 開戶目的       | /step11 | [DataInput_4.vue](/src/views/open/aoa/personalAccount/DataInput_4.vue)                 |
|        8 | 確認資料 ep1   | /step12 | [DataInput_5.vue](/src/views/open/aoa/personalAccount/DataInput_5.vue)                 |
|        9 | 服務開通       | /step13 | [ServiceActivation_1.vue](/src/views/open/aoa/personalAccount/ServiceActivation_1.vue) |
|       10 | 網路銀行       | /step14 | [ServiceActivation_2.vue](/src/views/open/aoa/personalAccount/ServiceActivation_2.vue) |
|       11 | 約定轉入帳號   | /step15 | [ServiceActivation_3.vue](/src/views/open/aoa/personalAccount/ServiceActivation_3.vue) |
|       12 | 確認資料 ep2   | /step16 | [ServiceActivation_4.vue](/src/views/open/aoa/personalAccount/ServiceActivation_4.vue) |
|       13 | 選擇卡片       | /step17 | [ApplyCreditCard_1.vue](/src/views/open/aoa/personalAccount/ApplyCreditCard_1.vue)     |
|       14 | 卡片申辦資訊   | /step18 | [ApplyCreditCard_2.vue](/src/views/open/aoa/personalAccount/ApplyCreditCard_2.vue)     |
|       15 | 確認資料 ep3   | /step19 | [ApplyCreditCard_3.vue](/src/views/open/aoa/personalAccount/ApplyCreditCard_3.vue)     |
|       16 | 預約取號       | /step20 | [BookBank.vue](/src/views/open/aoa/personalAccount/BookBank.vue)                       |
|       17 | 預約申請結果   | /step21 | [BookBankResult.vue](/src/views/open/aoa/personalAccount/BookBankResult.vue)           |

> 以上收到回傳 flowStep 代表已請求儲存上一步驟欄位

---

## flowStep 對應 DB 欄位

> 詳情參見 [OCADATA.md](./OCADATA.md)

## router 目錄

- [入口頁(step1)](#step1)
- [申辦帳戶(step4)](#step4)
- [簡訊 OTP(step2)](#step2)
- [EmailOTP(step4)](#step3)
- [證件上傳(step6)](#step6)
- [OCR 資料確認(step7)](#step7)
- [個人資料(step8)](#step8)
- [通訊資料(step9)](#step9)
- [法定代理人(step10)](#step10)
- [開戶目的(step11)](#step11)
- [服務功能開通(step13)](#step13)
- [網路銀行申請(step14)](#step14)
- [約定轉入帳戶(step15)](#step15)
- [資料確認 ep3(step16)](#step16)
- [信用卡申辦資訊(step18)](#step18)

---

## 入口頁 <a id="step1"></a>

[檔案](/src/views/open/aoa/personalAccount/AccountReservation.vue)

<details>

### 流程

- 檢核(需求書 3.2.1.3)
  - 外國人身分
    - 頁面跳轉錯誤頁(/error)
  - 是否有已預約成功資料
    - 判別欄位 txnResult === "S"
    - 頁面跳轉結果頁(step21)
  - 前次預約開戶作業尚未完成
    - 判別欄位 flowStep > 1
      - 是 → 彈出視窗
        - 繼續申辦 → 頁面跳轉簡訊 OTP(step2)
        - 重新填寫 → 頁面跳轉選擇申辦帳戶(step4)
      - 否 → 頁面跳轉選擇申辦帳戶(step4)
  - 檢核有無 CIF 資料
    - 狀態 hascif.value = true

### 已完成

1. 檢核流程
2. 對接檢核外國人 API 及申辦狀態(/oca/validateIdAndDob)

### 待辦

條款-共同行銷聲明取消檢核

### 待優化

1. [util isOverAgeDateOnly](/src/utils/dateUtils.js) 判斷年齡工具還不夠嚴謹，目前如輸入超過當年度年分暫時先回 false，可考慮回新增錯誤碼。
2. 目前檢核流程會先請求 /user/birthdayCheck 驗證 CIF 身分後才請求檢核外國人 API 及申辦狀態 API，可考慮合成一次請求減少請求次數。

</details>

---

## 申辦帳戶 <a id="step4"></a>

[檔案](/src/views/open/aoa/personalAccount/AccountType.vue)

<details>

### 流程

- 欄位說明(需求書 3.2.2.3)
  - 臺/外幣帳戶可擇一單獨申請(必填)
  - 證券戶(成年、選擇申辦臺幣帳戶 → 顯示)，不可單獨開立。
  - 信託戶(有本國稅務身分、成年、選擇申辦臺幣帳戶 → 顯示)，不可單獨開立。
  - 信用卡(成年顯示)

</details>

---

## 簡訊 OTP <a id="step2"></a>

[檔案](/src/views/open/aoa/personalAccount/AccountPhoneOTP.vue)

### 待辦

檢核 CIF 重複手機號碼(API 待開發)

---

## EmailOTP <a id="step3"></a>

[檔案](/src/views/open/aoa/personalAccount/AccountEmailOTP.vue)

<details>

### 流程

- 驗證成功後取得國家、銀行、卡片列表及預約開戶資料
- 調用 setAoaData 組合資料轉存 store
- 若 flowStep > 1 跳轉對應頁面

### 已完成

1. 對接國家列表 API(/oca/getCountryList)
2. 對接取得預約開戶資料 API(/oca/preOpenAccountQuery)

### 待優化

- 因為請求資料落地及拉取，需每次交換所有欄位組合資料且需預先取得多種列表，可考慮分階段做整合。

</details>

---

## 上傳證件 <a id="step6"></a>

[檔案](/src/views/open/aoa/personalAccount/IDUpload_1.vue)

<details>

### 已完成

- 檢核 base64 檔案類型、大小 8MB

### 待辦

流程待討論，使用共用的身份辨識流程。

</details>

---

## 辨識資料確認 <a id="step7"></a>

[檔案](/src/views/open/aoa/personalAccount/IDUpload_2.vue)

<details>

### 流程

- 欄位說明(需求書 3.2.5.3)
- 身分證 ID-可修改(需求書 3.2.5.2)
- 檢核 CIF
  - 是 → 提醒一次彈出視窗姓名是否與 CIF 相同
  - 否 → 檢核客戶身分證資訊
- 發查戶政司換補發正確性檢核(API 待開發)
  - 身分證檢核失敗 popup
  - 身分證檢核失敗 popup

### 已完成

1. 檢核 OCR ID 與 CIF 是否一致
2. 年份下拉卷軸定位系統民國年 - 18，e.g.民國 114 年 - 18 及定位到 96 年。

### 待辦

- 發查戶政司換補發 API

### 待優化

- 修改身分證後測試是否影響暫存流程

</details>

## 個人資料 <a id="step8"></a>

[檔案](/src/views/open/aoa/personalAccount/DataInput_1.vue)

<details>

### 流程

- 欄位說明(需求書 3.2.6.3)
- 英文姓名
  - 預先待入 CIP 資料，如有勾選申請外幣帳戶為必填。
- 任職公司
  - 若職業類別選擇 12(自由業相關)13(學生)，則不顯示。
- 職務類別
  - 若職業類別選擇 12(自由業相關)13(學生)，則只顯示 05(學生/家管/無業)選項。

### 已完成

1. 對接取得職業類別列表 API
2. 英文姓名欄位預先待入及檢核

### 待辦

- 職業類別列表暫時先從元氣貸 API /esrv/getOptionListGenki 取得，看有無需求各自維護。

</details>

## 通訊資料 <a id="step9"></a>

[檔案](/src/views/open/aoa/personalAccount/DataInput_2.vue)

<details>

### 流程

- 欄位說明(需求書 3.2.6.6)
- 連絡電話(選填)
  - 區碼限制 4 位
  - 電話號碼限制 12 位
  - 分機號碼限制 5 位
- 下一步(按鈕)
  - 未成年 → 填寫法定代理人(step10)
  - 成年 → 填寫開戶目的(step11)

### 已完成

1. 手機板電話相關 input 標籤加上調用數字鍵盤屬性
2. 戶籍及聯絡地址資料初始化

### 待辦

- 因尚未得知 CIF 英文地址欄位，英文地址初始化待完成。

</details>

## 法定代理人(未成年) <a id="step10"></a>

[檔案](/src/views/open/aoa/personalAccount/DataInput_3.vue)

<details>

### 流程

- 欄位說明(需求書 3.2.6.9)
- 英文姓名
  - 有申請外幣帳戶必填

### 已完成

1. 略過此步驟，臨櫃填寫按鈕

</details>

## 開戶目的 <a id="step11"></a>

[檔案](/src/views/open/aoa/personalAccount/DataInput_4.vue)

<details>

### 流程

- 欄位說明(需求書 3.2.7.1.3)
- 臺幣帳戶開戶目的
  - 勾選開立台幣帳戶顯示
  - 勾選開立證券戶預設 03(證券)，不可修改
- 外幣帳戶開戶目的
  - 勾選開立外幣帳戶顯示
- 存款資金來源
  - 若職業類別為 12(家管、無業...) 不顯示 01(薪資/獎金)、07(營業收入/自營事業/執業所得)
  - 若職業類別為 13(學生) 不顯示 01(薪資/獎金)、07(營業收入/自營事業/執業所得)、03(退休金)
  - 上一步(按鈕)
    - 申請人未成年或略過法定代理人 → 通訊資料填寫(step9)
    - 申請人未成年 → 法定代理人資料填寫(step10)

### 已完成

1. 選項篩選及流程檢核

</details>

## 服務功能開通 <a id="step13"></a>

[檔案](/src/views/open/aoa/personalAccount/ServiceActivation_1.vue)

<details>

### 流程

- 欄位說明(需求書 3.2.8.1.3)
- 帳單寄送方式
  - 臺幣及外幣帳戶皆申請存摺時顯示
  - 其一無摺顯示文字：本行將以電郵方式寄送電子對帳單
- 金融卡
  - 未滿 15 歲不顯示此選項
  - 無摺為必須申請不顯示
- 約定轉帳功能
  - 有金融卡顯示
  - 約定轉入帳號限額為 200 萬/筆，300 萬/日
- 非約定轉帳功能
  - 有金融卡顯示
  - 成年預設開啟
  - 非約定轉帳「金融卡」限額為 3 萬/筆，3 萬/日
- 國內消費扣款功能
  - 選擇 visa 金融卡顯示且預設開啟
- 國外消費刷卡功能
  - 成年及選擇 visa 金融卡顯示，預設開啟。
- 國外提款功能
  - 成年及選擇 visa 金融卡顯示，預設開啟。

### 已完成

表單驗證

</details>

## 網路銀行申請 <a id="step14"></a>

[檔案](/src/views/open/aoa/personalAccount/ServiceActivation_2.vue)

<details>

### 流程

- 欄位說明(需求書 3.2.8.2.3)
- 略過申請按鈕
  - 前一頁判定為無摺(臺外幣皆「無摺」)，必須申請網銀，不顯示提示文字。
  - 有約定轉入帳號 → 進入「服務開通-約定轉入帳號」頁
  - 無約定轉入帳號 → 進入「服務開通-確認資料」頁
- 使用者代號
  - 無摺申請文必填，有摺則選填。
  - 四項規則模糊比對：長度 6~12 字元、英數字混合、連續 4 字元不相同不連續(e.g.1111,aaaa,8765,ABCD)、敏感資料模糊比對
- 本人本行轉帳功能
  - 無摺申請為必填
- 約定轉帳功能
  - 無摺申請為必填
- OTP 簡訊密碼服務
  - 無摺申請為必填
  - 預設開啟
- 語音服務
  - 無摺申請為必填
  - 預設開啟
- 下一步(按鈕)
  - 有開啟約定轉帳號 → 約定轉入帳號填寫(step15)
  - 無開啟約定轉帳號 → 資料確認頁(step16)

### 已完成

1. 跳過按鈕條件判定
2. 驗證使用者帳號四項規則模糊比對
3. 表單驗證

</details>

## 約定轉入帳號 <a id="step15"></a>

<p style="color: tomato">有開啟約定轉入帳戶功能才顯示內容</p>

[檔案](/src/views/open/aoa/personalAccount/ServiceActivation_3.vue)

<details>

### 流程

- 欄位說明(需求書 3.2.8.3.3)
- 帳號
  - 手機預設調用數字鍵盤
- 上一步(按鈕)
  - 有申請網路銀行 → 網路銀行設定(step14)
  - 無申請網路銀行 → 服務開通(step13)

</details>

## 確認資料 ep3 <a id="step16"></a>

[檔案](/src/views/open/aoa/personalAccount/ServiceActivation_4.vue)

<details>

### 流程

- 上一步(按鈕)
  - 有開啟約定轉入帳戶 → 約定轉入帳戶(step15)
  - 無開啟約定轉入帳戶&&有申請網路銀行 → 網路銀行設定(step14)
  - 無開啟約定轉入帳戶&&無申請網路銀行 → 服務功能開通(step13)

### 已完成

- 上、下一步跳轉邏輯

</details>

## 選擇卡片 <a id="step17"></a>

[檔案](/src/views/open/aoa/personalAccount/ApplyCreditCard_1.vue)

<details>

### 已完成

- 對接信用卡列表 API /oca/getCreditCardList

### 待優化

- 目前 API 回傳格視為 html template 前端使用 v-html render 資料，以資安考量不太合適，可能可以優化回傳格式或前端先做字串篩選後 render。

</details>

## 申辦資訊 <a id="step18"></a>

[檔案](/src/views/open/aoa/personalAccount/ApplyCreditCard_2.vue)

<details>

### 流程

- 欄位說明(需求書 3.2.9.2.2)
- 有本行信用卡-不顯示最高學歷、畢業國小、婚姻狀況、職業類別、年收入等欄位且不傳至端末。
- 無本行信用卡所以欄位必填
- 行業別為 19(學生)和 20(家管)者
  - 不顯示職稱(資料傳送學生或家管)、到職日(傳送當月 1 日)、年收入金額(送空值)、公司地址(送戶籍地址)
- 聯絡或帳單寄送地址
  - 下拉選單不顯示「同公司地址」。

### 待辦

- 取得使用者有無申辦過信用卡 API 待開發

</details>

## 預約分行線上取號 <a id="step20"></a>

[檔案](/src/views/open/aoa/personalAccount/BookBank.vue)

<details>

### 已完成

- 參考數存翻新優化流程

### 待辦

- 取得分行當日可預約時間 API /aoa/bankService (需 P4 以上環境測試)
- 預約取號 API /aoa/bankBooking (需 P4 以上環境測試)

</details>
