/**
 * 晶片金融卡 Windows
 */
var ServiSignErrorCode = 61001;

String.prototype.replaceAll = function (search, replacement) {
  var target = this;
  return target.split(search).join(replacement);
};

export default function getYuantaCGWebATMSVIAdapterObj() {
  var LibName = "YuantaCGWebATMSVIAdapter";
  var minServiSignVersion = "0.0.0.0";
  var minLibVersion = "0.0.0.0";
  var LibDir = "Yuanta";
  var MinimalInstallerVersion = "1.0.19.1030";
  var MinimalInstallerVersion_Mac = "";
  var MinimalInstallerVersion_Linux = "";
  var JSVersion = "1.0.18.0816";
  var ServiSignMode_Tab = 0x0;
  var ServiSignMode_Browser = 0x1;
  var ServiSignMode = ServiSignMode_Browser;

  function ServiSignConnectError() {
    ServiSignErrorCode = 61006;
  }
  function ServiSignLoadComponentError() {}

  var VersionCompare_Error = 0x00;
  var VersionCompare_Bigger = 0x01;
  var VersionCompare_Smaller = 0x02;
  var VersionCompare_Same = 0x03;
  // eslint-disable-next-line
  function ServiSignLog(LogMessage) {}
  // eslint-disable-next-line
  function Sleep(milliseconds) {
    var start = new Date().getTime();
    for (var i = 0; i < 1e7; i++) {
      if (new Date().getTime() - start > milliseconds) {
        break;
      }
    }
  }
  function Base64Encode(input) {
    return encodeURIComponent(window.btoa(unescape(encodeURIComponent(input))));
  }
  function Base64Decode(input) {
    if (input == undefined) return "";
    return decodeURIComponent(escape(window.atob(input)));
  }
  function FixArray(inputArray) {
    ServiSignLog("FixArray: " + inputArray);
    var array = inputArray.split(";");

    while (array.indexOf("") != -1) {
      var EmptyIndex = array.indexOf("");
      array.splice(EmptyIndex, 1);
    }

    array.toArray = function () {
      return this;
    };
    return array;
  }
  // eslint-disable-next-line
  function KeepAlive(DataObj) {
    var temp = "";
    DataObj.KeepAlive = true;
    DataObj.topuidetect = true;
    DataObj.ServiSignMainThread = true;
    do {
      temp = ServiSignObj.Send(DataObj);
    } while (temp == "heartbeat");
    return temp;
  }
  // eslint-disable-next-line
  function isServiSignErrorCode(input) {
    var ErrorCode = parseInt(input) || 0;
    return 61000 < ErrorCode && ErrorCode < 61999;
  }

  function VersionCompare(VersionA, VersionB) {
    var iVersionA =
      parseInt(
        VersionA.replaceAll(",", "").replaceAll(".", "").replaceAll(" ", "")
      ) || 0;
    var iVersionB =
      parseInt(
        VersionB.replaceAll(",", "").replaceAll(".", "").replaceAll(" ", "")
      ) || 0;

    if (iVersionA == 0 || iVersionB == 0) return VersionCompare_Error;
    if (iVersionA > iVersionB) return VersionCompare_Bigger;
    if (iVersionA < iVersionB) return VersionCompare_Smaller;
    return VersionCompare_Same;
  }
  function BrowserDetection() {
    var sBrowser,
      sUsrAg = navigator.userAgent;

    if (sUsrAg.indexOf("Edge") > -1) {
      sBrowser = "Edge";
    } else if (sUsrAg.indexOf("Chrome") > -1) {
      sBrowser = "Chrome";
    } else if (sUsrAg.indexOf("Safari") > -1) {
      sBrowser = "Safari";
    } else if (sUsrAg.indexOf("Opera") > -1) {
      sBrowser = "Opera";
    } else if (sUsrAg.indexOf("Firefox") > -1) {
      sBrowser = "Firefox";
    } else if (sUsrAg.indexOf("MSIE") > -1) {
      sBrowser = "Internet Explorer";
    } else {
      sBrowser = "unknown";
    }
    return sBrowser;
  }
  function detectOS() {
    const ua = navigator.userAgent;
    if (/Macintosh|Mac OS X/.test(ua)) return "MacOS";
    if (/Windows/.test(ua)) return "Windows";
    if (/Linux/.test(ua)) return "Linux";
    if (/iPhone|iPad|iPod/.test(ua)) return "iOS";
    if (/Android/.test(ua)) return "Android";
    return "Unknown";
  }
  function verifyURL(url) {
    if (url.indexOf("alert(") >= 0) {
      return "";
    }
    return url;
  }
  function getServiSignObj() {
    var portList = [56421, 56521, 56621];
    var InstallerName = "YuantaServiSignAdapterSetup";

    var Url_Part1 = "https://localhost:";
    var SessionID = "";
    var ServiSignUrl = "";

    var WebURL = "";

    var realServiSignVersion = "";
    var realLibVersion = "";
    var realInstallerVersion = "";
    var CurrenOSMinimalInstallerVersion = null;

    var needUpdate = false;
    var Browser = "";
    var OS = null;

    var CallbackFunction = undefined;

    var ServiSignObj = {
      sendData: function (url, DataObj) {
        var resultObj;
        var xhr = new XMLHttpRequest();
        var XMLHttpRequestAsynchronously = DataObj.asynchronously == true;
        try {
          xhr.open("POST", verifyURL(url), XMLHttpRequestAsynchronously);
        } catch (err) {
          return "";
        }
        xhr.setRequestHeader(
          "Content-Type",
          "application/x-www-form-urlencoded"
        );
        var onLoadHandler = function () {
          try {
            resultObj = JSON.parse(this.responseText);
          } catch (err) {
            if (this.responseText != undefined) {
              resultObj = new Object();
              resultObj.result = this.responseText.substring(
                11,
                this.responseText.length - 2
              );
            } else {
              resultObj = "";
            }
          }
          if (XMLHttpRequestAsynchronously) {
            if (CallbackFunction == undefined) {
              alert("[Error] You Should Call SetServiSignCallback First");
            } else {
              CallbackFunction(Base64Decode(resultObj.result));
              CallbackFunction = undefined;
            }
          }
        };
        xhr.onload = onLoadHandler;

        DataObj.comname = LibName;
        DataObj.libdir = LibDir;
        if (ServiSignMode == ServiSignMode_Tab) {
          DataObj.sessionid = SessionID;
        } else if (ServiSignMode == ServiSignMode_Browser) {
          DataObj.sessionid = Browser;
        }
        DataObj.ServiSignMode = ServiSignMode;
        DataObj.ServiSignBrowser = Browser;
        DataObj.JSVersion = JSVersion;
        DataObj.minlibversion = minLibVersion;
        DataObj.url = WebURL;
        DataObj.minserverversion = minServiSignVersion;
        DataObj.InstallerName = InstallerName;

        var readyDataObj = "Parameter=" + Base64Encode(JSON.stringify(DataObj));

        try {
          //覆寫元件回傳缺失的 Content-Type
          xhr.overrideMimeType("application/json");
          xhr.send(readyDataObj);
        } catch (err) {
          var header = xhr.getResponseHeader("via");
          if (header) {
            ServiSignErrorCode = 61014;
          }
          return undefined;
        }
        return resultObj;
      },
      TryPort: function () {
        var resultObj;
        var DataObj = new Object();
        var ErrorCode = 0;

        OS = detectOS();
        Browser = BrowserDetection();

        ServiSignLog(OS);
        ServiSignLog(Browser);

        DataObj.functionname = "ServiSignEcho";
        ServiSignUrl = "";

        WebURL = document.URL.substring(
          0,
          document.URL.indexOf("/", document.URL.indexOf("/") + 2)
        );

        if (ServiSignUrl == "" || ServiSignUrl == "fail") {
          for (var i = 0; i < portList.length; i++) {
            var url;
            if (OS == "Mac") {
              url = Url_Part1 + (portList[i] - 2000);
            } else {
              url = Url_Part1 + portList[i];
            }

            ServiSignLog("Echo URL: " + url);

            resultObj = this.sendData(url, DataObj);
            if (resultObj != undefined) {
              ErrorCode = Base64Decode(resultObj.result);

              if (ErrorCode != "" && ErrorCode != "0") {
                ServiSignLog("Error code: " + ErrorCode);
                continue;
              }
              ServiSignUrl = url;
              break;
            }
            if (ServiSignErrorCode == 61014) {
              ServiSignLog("Using proxy");
              return false;
            }
          }
        } else {
          ServiSignLog("Echo URL: " + url);
          resultObj = this.sendData(ServiSignUrl, DataObj);
        }
        if (resultObj == undefined) {
          ServiSignConnectError();
          return false;
        }

        ServiSignErrorCode = parseInt(ErrorCode) || 0;
        if (ServiSignErrorCode !== 0) {
          return false;
        }

        realServiSignVersion = Base64Decode(resultObj.ServerVersion);
        realLibVersion = Base64Decode(resultObj.LibVersion);
        realInstallerVersion = Base64Decode(resultObj.InstallerVersion);

        if (SessionID == "") {
          SessionID = Base64Decode(resultObj.SessionID);
        }

        if (OS == "Windows") {
          CurrenOSMinimalInstallerVersion = MinimalInstallerVersion;
        } else if (OS == "Mac") {
          CurrenOSMinimalInstallerVersion = MinimalInstallerVersion_Mac;
        } else if (OS == "Linux") {
          CurrenOSMinimalInstallerVersion = MinimalInstallerVersion_Linux;
        }

        needUpdate =
          VersionCompare(
            CurrenOSMinimalInstallerVersion,
            realInstallerVersion
          ) == VersionCompare_Bigger ||
          VersionCompare(
            CurrenOSMinimalInstallerVersion,
            realInstallerVersion
          ) == VersionCompare_Error;

        ServiSignErrorCode = 0;
        return true;
      },
      Send: function (DataObj) {
        DataObj.comname = LibName;
        var resultObj = this.sendData(ServiSignUrl, DataObj);
        try {
          return Base64Decode(resultObj.result);
        } catch (err) {
          return "";
        }
      },
      getCGServiSignVersion: function () {
        return realServiSignVersion;
      },
      getLibVersion: function () {
        return realLibVersion;
      },
      getInstallerVersion: function () {
        return realInstallerVersion;
      },
      getMinimalInstallerVersion: function () {
        return CurrenOSMinimalInstallerVersion;
      },
      ServiSigninit: function () {
        var XMLHttpRequestSupported =
          typeof new XMLHttpRequest().responseType === "string";

        if (!XMLHttpRequestSupported) {
          alert("This Browser does NOT support XMLHttpRequest");
          return false;
        }
        return this.TryPort();
      },
      ServiSignRelease: function () {
        if (ServiSignErrorCode != 0) {
          return;
        }
        var DataObj = new Object();
        DataObj.functionname = "ServiSignRelease";
        DataObj.minlibversion = minLibVersion;
        this.Send(DataObj);

        realServiSignVersion = "";
        realLibVersion = "";
        realInstallerVersion = "";
        CurrenOSMinimalInstallerVersion = null;

        SessionID = "";
        needUpdate = false;
        ServiSignErrorCode = 0;
      },
      ServiSignForceRelease: function () {
        var DataObj = new Object();
        DataObj.functionname = "ServiSignForceRelease";
        DataObj.minlibversion = minLibVersion;
        this.Send(DataObj);

        realServiSignVersion = "";
        realLibVersion = "";
        realInstallerVersion = "";
        CurrenOSMinimalInstallerVersion = null;

        SessionID = "";
        needUpdate = false;
        ServiSignErrorCode = 0;
      },
      setServiSignCallback: function (InputFunction) {
        CallbackFunction = InputFunction;
      },
      needUpdateInstaller: function () {
        return needUpdate;
      },
    };
    return ServiSignObj;
  }
  var ServiSignObj = getServiSignObj();
  var ServiSignInterface = {
    GetServiSignVersion: function () {
      return ServiSignObj.getCGServiSignVersion();
    },
    GetLibVersion: function () {
      return ServiSignObj.getLibVersion();
    },
    GetInstallerVersion: function () {
      return ServiSignObj.getInstallerVersion();
    },
    GetMinimalInstallerVersion: function () {
      return ServiSignObj.getMinimalInstallerVersion();
    },
    SetServiSignCallback: function (InputFunction) {
      ServiSignObj.setServiSignCallback(InputFunction);
    },
    NeedUpdateInstaller: function () {
      return ServiSignObj.needUpdateInstaller();
    },
    ServiSignForceRelease: function () {
      return ServiSignObj.ServiSignForceRelease();
    },

    ConnectCard: function (readerName) {
      var DataObj = new Object();
      DataObj.functionname = "ConnectCard";
      DataObj.readerName = readerName;
      DataObj.ServiSignFunctionIndex = 0;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    DisconnectCard: function () {
      var DataObj = new Object();
      DataObj.functionname = "DisconnectCard";
      DataObj.ServiSignFunctionIndex = 1;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    VerifyPIN: function (
      bReaderName,
      bAdvReaderList,
      PIN,
      iFlags,
      iReplugTime
    ) {
      var DataObj = new Object();
      DataObj.functionname = "VerifyPIN";
      DataObj.bReaderName = bReaderName;
      DataObj.bAdvReaderList = bAdvReaderList;
      DataObj.PIN = PIN;
      DataObj.iFlags = iFlags;
      DataObj.iReplugTime = iReplugTime;
      DataObj.ServiSignFunctionIndex = 2;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    VerifyPINEx: function (strName, bAdvReaderList, iFlags, iReplugTime) {
      var DataObj = new Object();
      DataObj.functionname = "VerifyPINEx";
      DataObj.strName = strName;
      DataObj.bAdvReaderList = bAdvReaderList;
      DataObj.iFlags = iFlags;
      DataObj.iReplugTime = iReplugTime;
      DataObj.ServiSignFunctionIndex = 3;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    GetTAC: function (bData, iFlags) {
      var DataObj = new Object();
      DataObj.functionname = "GetTAC";
      DataObj.bData_ServiSignBase64Flag = true;
      DataObj.bData = Base64Encode(bData);
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 4;

      return ServiSignObj.Send(DataObj);
    },
    GetErrorCode: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetErrorCode";
      DataObj.ServiSignFunctionIndex = 5;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    GetServerAuth: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetServerAuth";
      DataObj.ServiSignFunctionIndex = 6;

      return ServiSignObj.Send(DataObj);
    },
    VerifyServerResponse: function (bResponse) {
      var DataObj = new Object();
      DataObj.functionname = "VerifyServerResponse";
      DataObj.bResponse = bResponse;
      DataObj.ServiSignFunctionIndex = 7;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    SelectEF: function (EFID) {
      var DataObj = new Object();
      DataObj.functionname = "SelectEF";
      DataObj.EFID = EFID;
      DataObj.ServiSignFunctionIndex = 8;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    GetAccount: function (index) {
      var DataObj = new Object();
      DataObj.functionname = "GetAccount";
      DataObj.index = index;
      DataObj.ServiSignFunctionIndex = 9;

      return ServiSignObj.Send(DataObj);
    },
    GenRandom: function () {
      var DataObj = new Object();
      DataObj.functionname = "GenRandom";
      DataObj.ServiSignFunctionIndex = 10;

      return ServiSignObj.Send(DataObj);
    },
    GetSN: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetSN";
      DataObj.ServiSignFunctionIndex = 11;

      return ServiSignObj.Send(DataObj);
    },
    GetCardStatus: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetCardStatus";
      DataObj.ServiSignFunctionIndex = 12;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    ReadRecord: function (index, iFlags) {
      var DataObj = new Object();
      DataObj.functionname = "ReadRecord";
      DataObj.index = index;
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 13;

      return ServiSignObj.Send(DataObj);
    },
    GetReaderList: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetReaderList";
      DataObj.ServiSignFunctionIndex = 14;

      return FixArray(ServiSignObj.Send(DataObj));
    },
    ChangePIN: function (oldPIN, newPIN) {
      var DataObj = new Object();
      DataObj.functionname = "ChangePIN";
      DataObj.oldPIN = oldPIN;
      DataObj.newPIN = newPIN;
      DataObj.ServiSignFunctionIndex = 15;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    DetectAdvReader: function (bReader, bAdvReaderList, iFlags, iReplugTime) {
      var DataObj = new Object();
      DataObj.functionname = "DetectAdvReader";
      DataObj.bReader = bReader;
      DataObj.bAdvReaderList = bAdvReaderList;
      DataObj.iFlags = iFlags;
      DataObj.iReplugTime = iReplugTime;
      DataObj.ServiSignFunctionIndex = 16;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    DoInquiryTAC: function (
      PIN,
      bTermainalDeviceCheckID,
      bAccountNo,
      bPCode,
      iFlags
    ) {
      var DataObj = new Object();
      DataObj.functionname = "DoInquiryTAC";
      DataObj.PIN = PIN;
      DataObj.bTermainalDeviceCheckID = bTermainalDeviceCheckID;
      DataObj.bAccountNo = bAccountNo;
      DataObj.bPCode = bPCode;
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 17;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    DoTransferTAC: function (
      PIN,
      bTermainalDeviceID,
      bTermainalDeviceCheckID,
      bOutBankNo,
      bOutAccountNo,
      bInBankNo,
      bInAccountNo,
      bAmount,
      bPCode,
      bServerDataTime,
      iFlags
    ) {
      var DataObj = new Object();
      DataObj.functionname = "DoTransferTAC";
      DataObj.PIN = PIN;
      DataObj.bTermainalDeviceID = bTermainalDeviceID;
      DataObj.bTermainalDeviceCheckID = bTermainalDeviceCheckID;
      DataObj.bOutBankNo = bOutBankNo;
      DataObj.bOutAccountNo = bOutAccountNo;
      DataObj.bInBankNo = bInBankNo;
      DataObj.bInAccountNo = bInAccountNo;
      DataObj.bAmount = bAmount;
      DataObj.bPCode = bPCode;
      DataObj.bServerDataTime_ServiSignBase64Flag = true;
      DataObj.bServerDataTime = Base64Encode(bServerDataTime);
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 18;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    DoPayTaxTAC: function (
      bPIN,
      bTermainalDeviceID,
      bTermainalDeviceCheckID,
      bOutBankNo,
      bOutAccountNo,
      bWriteOffAccountNo,
      bTaxType,
      bTaxName,
      bAmount,
      bPCode,
      bServerDataTime,
      iFlags
    ) {
      var DataObj = new Object();
      DataObj.functionname = "DoPayTaxTAC";
      DataObj.bPIN = bPIN;
      DataObj.bTermainalDeviceID = bTermainalDeviceID;
      DataObj.bTermainalDeviceCheckID = bTermainalDeviceCheckID;
      DataObj.bOutBankNo = bOutBankNo;
      DataObj.bOutAccountNo = bOutAccountNo;
      DataObj.bWriteOffAccountNo = bWriteOffAccountNo;
      DataObj.bTaxType = bTaxType;
      DataObj.bTaxName = bTaxName;
      DataObj.bAmount = bAmount;
      DataObj.bPCode = bPCode;
      DataObj.bServerDataTime_ServiSignBase64Flag = true;
      DataObj.bServerDataTime = Base64Encode(bServerDataTime);
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 19;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    DoPayFeeTAC: function (
      bPIN,
      bTermainalDeviceID,
      bTermainalDeviceCheckID,
      bOutBankNo,
      bOutAccountNo,
      bFeeType,
      bFeeName,
      bAmount,
      bPCode,
      bServerDataTime,
      iFlags
    ) {
      var DataObj = new Object();
      DataObj.functionname = "DoPayFeeTAC";
      DataObj.bPIN = bPIN;
      DataObj.bTermainalDeviceID = bTermainalDeviceID;
      DataObj.bTermainalDeviceCheckID = bTermainalDeviceCheckID;
      DataObj.bOutBankNo = bOutBankNo;
      DataObj.bOutAccountNo = bOutAccountNo;
      DataObj.bFeeType = bFeeType;
      DataObj.bFeeName = bFeeName;
      DataObj.bAmount = bAmount;
      DataObj.bPCode = bPCode;
      DataObj.bServerDataTime_ServiSignBase64Flag = true;
      DataObj.bServerDataTime = Base64Encode(bServerDataTime);
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 20;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    GetVersion: function (flag) {
      var DataObj = new Object();
      DataObj.functionname = "GetVersion";
      DataObj.flag = flag;
      DataObj.ServiSignFunctionIndex = 21;

      return ServiSignObj.Send(DataObj);
    },
    GetTSAC: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetTSAC";
      DataObj.ServiSignFunctionIndex = 22;

      return ServiSignObj.Send(DataObj);
    },
    GetTSN: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetTSN";
      DataObj.ServiSignFunctionIndex = 23;

      return ServiSignObj.Send(DataObj);
    },
    UserBrowser: function (bBrowser) {
      var DataObj = new Object();
      DataObj.functionname = "UserBrowser";
      DataObj.bBrowser = bBrowser;
      DataObj.ServiSignFunctionIndex = 24;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    VerifyURL: function (bOutURL, iFlags) {
      var DataObj = new Object();
      DataObj.functionname = "VerifyURL";
      DataObj.bOutURL = bOutURL;
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 25;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    WRITE_RECORD_W_SNUM_TAC: function (bData, ip1p2, iFlags) {
      var DataObj = new Object();
      DataObj.functionname = "WRITE_RECORD_W_SNUM_TAC";
      DataObj.bData_ServiSignBase64Flag = true;
      DataObj.bData = Base64Encode(bData);
      DataObj.ip1p2 = ip1p2;
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 26;

      return ServiSignObj.Send(DataObj);
    },
    GenerateTAC: function (
      bPIN,
      bPCode,
      GenTAC,
      UserConirmData,
      bToBankNo,
      SessionKey,
      iCheckCard,
      iFlags
    ) {
      var DataObj = new Object();
      DataObj.functionname = "GenerateTAC";
      DataObj.bPIN = bPIN;
      DataObj.bPCode = bPCode;
      DataObj.GenTAC = GenTAC;
      DataObj.UserConirmData_ServiSignBase64Flag = true;
      DataObj.UserConirmData = Base64Encode(UserConirmData);
      DataObj.bToBankNo = bToBankNo;
      DataObj.SessionKey = SessionKey;
      DataObj.iCheckCard = iCheckCard;
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 27;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    ShowReaderList: function () {
      var DataObj = new Object();
      DataObj.functionname = "ShowReaderList";
      DataObj.ServiSignFunctionIndex = 28;

      return ServiSignObj.Send(DataObj);
    },
    TrancNo: function () {
      var DataObj = new Object();
      DataObj.functionname = "TrancNo";
      DataObj.ServiSignFunctionIndex = 29;

      return ServiSignObj.Send(DataObj);
    },
    TAC: function () {
      var DataObj = new Object();
      DataObj.functionname = "TAC";
      DataObj.ServiSignFunctionIndex = 30;

      return ServiSignObj.Send(DataObj);
    },
    TACMAC: function () {
      var DataObj = new Object();
      DataObj.functionname = "TACMAC";
      DataObj.ServiSignFunctionIndex = 31;

      return ServiSignObj.Send(DataObj);
    },
    GetNowReader: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetNowReader";
      DataObj.ServiSignFunctionIndex = 32;

      return ServiSignObj.Send(DataObj);
    },
    SetOutAccount: function (bOutAccount) {
      var DataObj = new Object();
      DataObj.functionname = "SetOutAccount";
      DataObj.bOutAccount = bOutAccount;
      DataObj.ServiSignFunctionIndex = 33;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    GetOutAccount: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetOutAccount";
      DataObj.ServiSignFunctionIndex = 34;

      return ServiSignObj.Send(DataObj);
    },
    GetAccountEx: function (index, iFlags) {
      var DataObj = new Object();
      DataObj.functionname = "GetAccountEx";
      DataObj.index = index;
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 35;

      return ServiSignObj.Send(DataObj);
    },
    VerifySN: function () {
      var DataObj = new Object();
      DataObj.functionname = "VerifySN";
      DataObj.ServiSignFunctionIndex = 36;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    ReadRecordEx: function (recordstart, recordend, iFlags) {
      var DataObj = new Object();
      DataObj.functionname = "ReadRecordEx";
      DataObj.recordstart = recordstart;
      DataObj.recordend = recordend;
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 37;

      return ServiSignObj.Send(DataObj);
    },
  };

  window.addEventListener("beforeunload", function () {
    if (ServiSignMode == ServiSignMode_Tab) {
      ServiSignObj.ServiSignRelease();
    }
  });
  if (!ServiSignObj.ServiSigninit()) {
    ServiSignLoadComponentError();
    return undefined;
  }

  return ServiSignInterface;
}

export function ServiSign_GetErrorCode() {
  return ServiSignErrorCode;
}
