# 臨櫃申請預約預計欄位

| 欄位名稱 | 型別 | 必填 | 中文名稱 | 顯示頁面 |
| -------- | ---- | ---- | -------- | -------- |

| `applyType` | `string` | 否 | 開戶類型(N:一般戶, S:薪轉戶) | step1
| `custId` | `string` | 是 | 身分證字號 | step1
| `birthday` | `string` | 是 | 生日(西元年) | step1
| `flowStep` | `string` | 是 | 案件執行步驟 |
| `applyTwAcct` | `string` | 否 | 申辦台幣帳戶 | step4
| `productType` | `string` | 是 | 台幣帳戶類別 | step4
| `applyFxAcct` | `string` | 否 | 申辦外幣帳戶 | step4
| `fxProductType` | `string` | 是 | 外幣帳戶類別 | step4
| `applySeAcct` | `string` | 否 | 申辦證券帳戶 | step4
| `applyTrustAcct` | `string` | 否 | 申辦信託帳戶 | step4
| `isCcrApply` | `string` | 否 | 是否申請信用卡 | step4
| `personalName` | `string` | 是| 中文姓名 | step7
| `registrationYear` | `string` | 是 | 發證年分 | step7
| `registrationMonth` | `string` | 是 | 發證月份 | step7
| `registrationDay` | `string` | 是 | 發證日期 | step7
| `registrationPlace` | `string` | 是 | 發證地點 | step7
| `idStatus` | `string` | 是 | 補換發狀態 | step7
| `chineseName` | `string` | 是 | 中文姓名 | step8
| `englishName` | `string` | 否 | 英文姓名 | step8
| `nationality` | `string` | 是 | 國籍 | step8
| `birthPlace` | `string` | 是 | 出生地 | step8
| `industryCode` | `string` | 是 | 行業別 | step8
| `jobCat` | `string` | 是 | 職業類別 | step8
| `employer` | `string` | 是 | 任職公司 | step8
| `jobTitle` | `string` | 是 | 職務類別 | step8
| `ctPhoneNat` | `string` | 否 | 連絡電話國碼 | step9
| `ctPhoneH` | `string` | 否 | 連絡電話區碼 | step9
| `ctPhone` | `string` | 否 | 連絡電話 | step9
| `ctPhoneE` | `string` | 否 | 連絡電話分機 | step9
| `regCity` | `string` | 是 | 戶籍縣市 | step9
| `regArea` | `string` | 是 | 戶籍區 | step9
| `regPost` | `string` | 是 | 戶籍郵遞區號 | step9
| `regAddress` | `string` | 是 | 戶籍地址 | step9
| `sameRegAdd` | `string` | 是 | 同戶籍地址 | step9
| `ctCity` | `string` | 是 | 通訊縣市 | step9
| `ctArea` | `string` | 是 | 通訊籍區 | step9
| `ctPost` | `string` | 是 | 通訊郵遞區號 | step9
| `ctAddress` | `string` | 是 | 通訊地址 | step9
| `engAddress1` | `string` | 否 | 英文地址 1 | step9
| `engAddress2` | `string` | 否 | 英文地址 2 | step9
| `reptOnlyone` | `string` | 否 | 未成年開戶僅有 1 位法定代理人 | step10
| `reptCustid1` | `string` | 否 | 法定代理人 1 身分證字號 | step10
| `reptName1` | `string` | 否 | 法定代理人 1 姓名 | step10
| `reptEngName1` | `string` | 否 | 法定代理人 1 英文姓名 | step10
| `reptBirthday1` | `string` | 否 | 法定代理人 1 生日 | step10
| `reptNationality1` | `string` | 否 | 法定代理人 1 國籍 | step10
| `reptCustid2` | `string` | 否 | 法定代理人 2 身分證字號 | step10
| `reptName2` | `string` | 否 | 法定代理人 2 姓名 | step10
| `reptEngname2` | `string` | 否 | 法定代理人 2 英文姓名 | step10
| `reptBirthday2` | `string` | 否 | 法定代理人 2 生日 | step10
| `reptNationality2` | `string` | 否 | 法定代理人 2 國籍 | step10
| `openAcctTarget` | `string` | 是 | 台幣帳戶開戶目的 | step11
| `openFcacctTarget` | `string` | 是 | 外幣帳戶開戶目的 | step11
| `amtFrom` | `string` | 是 | 存款資金來源 | step11
| `assetsFrom` | `string` | 是 | 資產財富的來源 | step11
| `exptransAmt` | `string` | 是 | 每月預期交易金額 | step11
| `exptransTimes` | `string` | 是 | 每月預期交易頻率 | step11
| `booktype` | `string` | 是 | 台幣存摺種類 | step13
| `fcbookType` | `string` | 是 | 外幣存摺種類 | step13
| `billSendWay` | `string` | 是 | 帳單寄送方式 | step13
| `atmCardType` | `string` | 否 | 申請金融卡種類 | step13
| `agreeTransfer` | `string` | 否 | 申請約定轉帳功能 | step13
| `nonAgreeTransfer` | `string` | 否 | 申請非約定轉帳功能 | step13
| `twShopping` | `string` | 否 | 國內消費扣款功能 | step13
| `nonTwShopping` | `string` | 否 | 國外消費刷卡功能 | step13
| `nonTwWithdraw` | `string` | 否 | 國外提款功能 | step13
| `isNnbApply` | `string` | 否 | 是否開通網路銀行 | step14
| `nnbUserid` | `string` | 否 | 使用者代號 | step14
| `nnbTransfer` | `string` | 否 | 本人本行轉帳功能 | step14
| `nnbAgreeTransfer` | `string` | 否 | 網銀約定轉帳功能 | step14
| `nnbOtp` | `string` | 否 | OTP 簡訊密碼服務 | step14
| `nnbVoice` | `string` | 否 | 網銀語音服務 | step14
| `isTransAcct` | `string` | 否 | 是否申請約定轉入帳號 | step15
| `transBank1` | `string` | 是 | 約定轉入銀行 1 | step15
| `transAccount1` | `string` | 是 | 約定轉入帳號 1 | step15
| `transAcctName1` | `string` | 是 | 約定轉入戶名 1 | step15
| `transRelation1` | `string` | 是 | 與此帳號受款人關係 1 | step15
| `transTarget1` | `string` | 是 | 約定此帳號之目的 1 | step15
| `transKnowMe1` | `string` | 是 | 是否認識約定帳戶的受款人 1 | step15
| `transBank2` | `string` | 是 | 約定轉入銀行 2 | step15
| `transAccount2` | `string` | 是 | 約定轉入帳號 2 | step15
| `transAcctName2` | `string` | 是 | 約定轉入戶名 2 | step15
| `transRelation2` | `string` | 是 | 與此帳號受款人關係 2 | step15
| `transTarget2` | `string` | 是 | 約定此帳號之目的 2 | step15
| `transKnowMe2` | `string` | 是 | 是否認識約定帳戶的受款人 2 | step15
| `transBank3` | `string` | 是 | 約定轉入銀行 3 | step15
| `transAccount3` | `string` | 是 | 約定轉入帳號 3 | step15
| `transAcctName3` | `string` | 是 | 約定轉入戶名 3 | step15
| `transRelation3` | `string` | 是 | 與此帳號受款人關係 3 | step15
| `transTarget3` | `string` | 是 | 約定此帳號之目的 3 | step15
| `transKnowMe3` | `string` | 是 | 是否認識約定帳戶的受款人 3 | step15
| `ccrProduct` | `string` | 否 | 信用卡產品別 | step17
| `ccrEducation` | `string` | 是 | 最高學歷 | step18
| `ccrGraduatedEs` | `string` | 是 | 畢業國小 | step18
| `ccrMarriage` | `string` | 是 | 婚姻狀況 | step18
| `ccrHouseStatus` | `string` | 是 | 住宅狀況 | step18
| `ccrIndustryCode` | `string` | 是 | 行業別 | step18
| `ccrJobTitle` | `string` | 是 | 職稱 | step18
| `ccrArrivalDate` | `string` | 是 | 到職日 | step18
| `ccrIncome` | `string` | 是 | 年收入 | step18
| `ccrCompanyCity` | `string` | 是 | 公司地址縣市 | step18
| `ccrCompanyArea` | `string` | 是 | 公司地址區域 | step18
| `ccrCompanyAddress` | `string` | 是 | 公司地址 | step18
| `ccrSendAddrWay` | `string` | 是 | 聯絡或帳單寄送地址 | step18
| `ccrReceiveMethod` | `string` | 是 | 卡片領取方式 | step18
| `servBranch` | `string` | 是 | 預約開戶分行 | step20
| `dueDate` | `string` | 是 | 預約開戶日期 | step20
| `expireDueDate` | `string` | 是 | 預約開戶到期日 | step20
| `bookStartTime` | `string` | 否 | 預約開戶起始時段 | step20
| `bookEndTime` | `string` | 否 | 預約開戶結束時段 | step20
| `otherDesc` | `string` | 否 | 其他服務備註 | step20
| `bookNum` | `string` | 否 | 預約號碼 | step20
| `txnDate` | `string` | 否 | 預約完成交易日期 | step20
| `txnResult` | `string` | 否 | 預約交易結果 | step20
| `errMsg` | `string` | 否 | 案件錯誤訊息 | step21
