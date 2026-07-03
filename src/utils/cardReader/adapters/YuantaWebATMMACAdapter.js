/**
 * 晶片金融卡 Mac
 */
var ServiSignErrorCode = 61001;

String.prototype.replaceAll = function (search, replacement) {
  var target = this;
  return target.split(search).join(replacement);
};

export default function getYuantaWebATMMACAdapterObj() {
  var LibName = "YuanTaWebATMAdapter";
  var minServiSignVersion = "0.0.0.0";
  var minLibVersion = "0.0.0.0";
  var LibDir = "Yuanta";
  var MinimalInstallerVersion = "1.0.18.1102";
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
  // eslint-disable-next-line
  function getCookie(CookieName) {
    var TargetName = CookieName + "=";
    var CookieArray = document.cookie.split(";");
    for (var i = 0; i < CookieArray.length; i++) {
      var CookieElement = CookieArray[i];
      while (CookieElement.charAt(0) == " ") {
        CookieElement = CookieElement.substring(1);
      }
      if (CookieElement.indexOf(TargetName) == 0) {
        return CookieElement.substring(TargetName.length, CookieElement.length);
      }
    }
    return "";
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
    var InstallerName = "YuantaServiSignMacSetup";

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

            resultObj = this.sendData(url, DataObj);
            if (resultObj != undefined) {
              ErrorCode = Base64Decode(resultObj.result);

              if (ErrorCode != "" && ErrorCode != "0") {
                continue;
              }
              ServiSignUrl = url;
              break;
            }
            if (ServiSignErrorCode == 61014) {
              return false;
            }
          }
        } else {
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

    GetVersion: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetVersion";
      DataObj.ServiSignFunctionIndex = 0;

      return ServiSignObj.Send(DataObj);
    },
    GetwxVersion: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetwxVersion";
      DataObj.ServiSignFunctionIndex = 1;

      return ServiSignObj.Send(DataObj);
    },
    GetReaderList: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetReaderList";
      DataObj.ServiSignFunctionIndex = 2;

      return FixArray(ServiSignObj.Send(DataObj));
    },
    ShowReaderList: function () {
      var DataObj = new Object();
      DataObj.functionname = "ShowReaderList";
      DataObj.ServiSignFunctionIndex = 3;

      return KeepAlive(DataObj);
    },
    GetCardStatus: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetCardStatus";
      DataObj.ServiSignFunctionIndex = 4;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    ConnectCard: function (ReaderName) {
      var DataObj = new Object();
      DataObj.functionname = "ConnectCard";
      DataObj.ReaderName = ReaderName;
      DataObj.ServiSignFunctionIndex = 5;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    DisconnectCard: function () {
      var DataObj = new Object();
      DataObj.functionname = "DisconnectCard";
      DataObj.ServiSignFunctionIndex = 6;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    VerifySN: function () {
      var DataObj = new Object();
      DataObj.functionname = "VerifySN";
      DataObj.ServiSignFunctionIndex = 7;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    VerifyPIN: function (
      cstrReader,
      cstrAdvReaderList,
      cstrPIN,
      iFlags,
      iReplugTime
    ) {
      var DataObj = new Object();
      DataObj.functionname = "VerifyPIN";
      DataObj.cstrReader = cstrReader;
      DataObj.cstrAdvReaderList = cstrAdvReaderList;
      DataObj.cstrPIN = cstrPIN;
      DataObj.iFlags = iFlags;
      DataObj.iReplugTime = iReplugTime;
      DataObj.ServiSignFunctionIndex = 8;

      return parseInt(KeepAlive(DataObj));
    },
    ChangePIN: function (cstrPIN, cstrnewPIN) {
      var DataObj = new Object();
      DataObj.functionname = "ChangePIN";
      DataObj.cstrPIN = cstrPIN;
      DataObj.cstrnewPIN = cstrnewPIN;
      DataObj.ServiSignFunctionIndex = 9;

      return parseInt(KeepAlive(DataObj));
    },
    GetTAC: function (cstrPIN, Data, iFlags) {
      var DataObj = new Object();
      DataObj.functionname = "GetTAC";
      DataObj.cstrPIN = cstrPIN;
      DataObj.Data_ServiSignBase64Flag = true;
      DataObj.Data = Base64Encode(Data);
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 10;

      return KeepAlive(DataObj);
    },
    GetErrorCode: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetErrorCode";
      DataObj.ServiSignFunctionIndex = 11;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    GetSN: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetSN";
      DataObj.ServiSignFunctionIndex = 12;

      return ServiSignObj.Send(DataObj);
    },
    SelectEF: function (cstrEFID) {
      var DataObj = new Object();
      DataObj.functionname = "SelectEF";
      DataObj.cstrEFID = cstrEFID;
      DataObj.ServiSignFunctionIndex = 13;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    ReadRecord: function (index, iFlags) {
      var DataObj = new Object();
      DataObj.functionname = "ReadRecord";
      DataObj.index = index;
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 14;

      return ServiSignObj.Send(DataObj);
    },
    ReadRecordEx: function (recordstart, recordend, iFlags) {
      var DataObj = new Object();
      DataObj.functionname = "ReadRecordEx";
      DataObj.recordstart = recordstart;
      DataObj.recordend = recordend;
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 15;

      return ServiSignObj.Send(DataObj);
    },
    TAC: function () {
      var DataObj = new Object();
      DataObj.functionname = "TAC";
      DataObj.ServiSignFunctionIndex = 16;

      return ServiSignObj.Send(DataObj);
    },
    TACMAC: function () {
      var DataObj = new Object();
      DataObj.functionname = "TACMAC";
      DataObj.ServiSignFunctionIndex = 17;

      return ServiSignObj.Send(DataObj);
    },
    TrancNo: function () {
      var DataObj = new Object();
      DataObj.functionname = "TrancNo";
      DataObj.ServiSignFunctionIndex = 18;

      return ServiSignObj.Send(DataObj);
    },
    GetTSAC: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetTSAC";
      DataObj.ServiSignFunctionIndex = 19;

      return ServiSignObj.Send(DataObj);
    },
    GetTSN: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetTSN";
      DataObj.ServiSignFunctionIndex = 20;

      return ServiSignObj.Send(DataObj);
    },
    DetectAdvReader: function (
      cstrReader,
      cstrAdvReaderList,
      iFlags,
      iReplugTime
    ) {
      var DataObj = new Object();
      DataObj.functionname = "DetectAdvReader";
      DataObj.cstrReader = cstrReader;
      DataObj.cstrAdvReaderList = cstrAdvReaderList;
      DataObj.iFlags = iFlags;
      DataObj.iReplugTime = iReplugTime;
      DataObj.ServiSignFunctionIndex = 21;

      return parseInt(KeepAlive(DataObj));
    },
    SetOutAccount: function (cstrOutAccount) {
      var DataObj = new Object();
      DataObj.functionname = "SetOutAccount";
      DataObj.cstrOutAccount = cstrOutAccount;
      DataObj.ServiSignFunctionIndex = 22;

      return parseInt(ServiSignObj.Send(DataObj));
    },
    GetOutAccount: function () {
      var DataObj = new Object();
      DataObj.functionname = "GetOutAccount";
      DataObj.ServiSignFunctionIndex = 23;

      return ServiSignObj.Send(DataObj);
    },
    GenerateTAC: function (
      cstrPIN,
      iPCode,
      cstrGenTAC,
      cstrUserConirmData,
      cstrToBankNo,
      cstrSessionKey,
      CheckCard,
      iFlags
    ) {
      var DataObj = new Object();
      DataObj.functionname = "GenerateTAC";
      DataObj.cstrPIN = cstrPIN;
      DataObj.iPCode = iPCode;
      DataObj.cstrGenTAC = cstrGenTAC;
      DataObj.cstrUserConirmData_ServiSignBase64Flag = true;
      DataObj.cstrUserConirmData = Base64Encode(cstrUserConirmData);
      DataObj.cstrToBankNo = cstrToBankNo;
      DataObj.cstrSessionKey = cstrSessionKey;
      DataObj.CheckCard = CheckCard;
      DataObj.iFlags = iFlags;
      DataObj.ServiSignFunctionIndex = 24;

      return parseInt(KeepAlive(DataObj));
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
