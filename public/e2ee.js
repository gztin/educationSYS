var e2eeObject = {
  aesKey:'',
  publicKey:'',
  timeStamp:'',
  rsaBuffer:'',
  encDataOne:'',
  encDataTwo:'',
  
  generateKey:function (p, inKeySize) {
	if( inKeySize == null || !(inKeySize ==128 || inKeySize ==256 || inKeySize ==192)){
		throw new UserException('Size of Aes key is invalid');
	} 
	var salt = hitrust.CryptoJS.lib.WordArray.random(128/8);
	return hitrust.CryptoJS.PBKDF2(p, salt, { keySize: inKeySize/32, iterations: 1000 });
  },

  protectData:function(pubKey, inKeySize, ts, data1, data2) {
	if((pubKey == undefined) || (pubKey == null) || (pubKey == '')){
		throw new UserException('Public key is empty');
	}
	if((data1 == undefined) || (data1 == null)){
		throw new UserException('Input data1 is empty');
	}
	var pKeyPem = "-----BEGIN PUBLIC KEY-----\n" + pubKey + "\n-----END PUBLIC KEY-----";
	this.publicKey = hitrust.KEYUTIL.getKey(pKeyPem);
    this.aesKey = this.generateKey(Math.random().toString(36).substring(2, 15), inKeySize);

    var encData1 = this.encryptDataBin(data1, 0, 'ECB', '');
	var encData2 = '';
	if((data2 != undefined) && (data2 != null)) {
        encData2 = this.encryptDataBin(data2, 0, 'ECB', '');
	}		
	var allData = this.getTimeKey(ts, hitrust.hexToBytes(this.aesKey.toString()), encData1, encData2);
	return hitrust.hextob64(hitrust.KJUR.crypto.Cipher.encrypt(allData, this.publicKey,'RSAByte').toUpperCase());
  },

  getTimeKey:function (now_utc, sessionKey, data1, data2) {
	var hexTime;
	var result = [];
	var finalResult = [];
	var totalLength = 0;
	
	totalLength = 2 + 8 + 2 + sessionKey.length + 2 + data1.length + 2 + data2.length;
	result.push((totalLength>>8) % (256));
	result.push((totalLength) % (256));
	
	hexTime = now_utc.toString(16);
	var count = hexTime.length;
	for (var i = 0 ; i < (16 - count); i++) {
		hexTime = '0' + hexTime;
	}
	
	for (var j = 0; j < 8; j++) {
		result.push(parseInt(hexTime.substring(j*2, j*2 + 2), 16));
	}

	result.push((sessionKey.length>>8) % (256));
	result.push((sessionKey.length) % (256));
	
	finalResult = result.concat(sessionKey);
	
	if (data1.length == 0) {
	    finalResult.push(0);
	    finalResult.push(0);
	} else {
	    finalResult.push((data1.length>>8) % (256));
	    finalResult.push((data1.length) % (256));
		finalResult = finalResult.concat(data1);
	}
	if (data2.length == 0) {
		finalResult.push(0);
		finalResult.push(0);
	} else {
	    finalResult.push((data2.length>>8) % (256));
	    finalResult.push((data2.length) % (256));
		finalResult = finalResult.concat(data2);
	}
	return finalResult;
  },
  
  zeroPadding:function(hex, bitLength) {
	  var s = "";
	  var nZero = bitLength / 4 - hex.length;
	  for (var i = 0; i < nZero; i++) {
		  s = s + "0";
	  }
	  return s + hex;
  },
  
  genAesKey:function (pubKey, inKeySize, ts) {
	if((pubKey == undefined) || (pubKey == null) || (pubKey == '')){
		throw new UserException('Public key value is invalid');
	} 
	var pKeyPem = "-----BEGIN PUBLIC KEY-----\n" + pubKey + "\n-----END PUBLIC KEY-----";
	this.publicKey = hitrust.KEYUTIL.getKey(pKeyPem);

    this.aesKey = this.generateKey(Math.random().toString(36).substring(2, 15), inKeySize);
	if (ts != undefined && ts != '') {
	  this.rsaBuffer = this.getTimeKey(ts, hitrust.hexToBytes(this.aesKey.toString()), '', '');
	  this.timeStamp = ts;
	} else {
	  this.timeStamp = getNowMSecs();
	  this.rsaBuffer = this.getTimeKey(timeStamp, hitrust.hexToBytes(this.aesKey.toString()), '', '');
	}
	var encBuffer = hitrust.KJUR.crypto.Cipher.encrypt(this.rsaBuffer, this.publicKey,'RSAByte');
	encBuffer = this.zeroPadding(encBuffer, this.publicKey.n.bitLength());
	
	return hitrust.hextob64(encBuffer.toUpperCase());
  },
  
  encPlainText:function (plainPwd) {
	var paddedData = this.pkcs5Padding(plainPwd, 16);
    var encData = hitrust.CryptoJS.AES.encrypt(paddedData, this.aesKey, { mode: hitrust.CryptoJS.mode.ECB, padding: hitrust.CryptoJS.pad.NoPadding }).toString();
    return encData;
  },

  formatEncData:function (inData, hashMode, padType, encMode, IVValue) {
	var result = [];
	var dataLen = 0;
	
	result.push((hashMode >> 8) % (256));
	result.push((hashMode) % (256));
	result.push((padType >> 8) % (256));
	result.push((padType) % (256));
	result.push((encMode >> 8) % (256));
    result.push((encMode) % (256));
	if (IVValue == undefined || IVValue == '') {
		result.push(0);
		result.push(0);
	} else {
		dataLen = IVValue.words.length*4;
		result.push((dataLen >> 8) % (256));
		result.push((dataLen) % (256));
		for (var i = 0; i < IVValue.words.length; i++) {
			var temp = IVValue.words[i];
			result.push((temp >> 24)%256);
			result.push((temp >> 16)%256);
			result.push((temp >> 8)%256);
			result.push((temp)%256);
		}		
	}
	
	dataLen = inData.length*4;
	result.push((dataLen>>8) % (256));
	result.push((dataLen) % (256));
	for (var i = 0; i < inData.length; i++) {
	  var temp = inData[i];
	  result.push((temp >> 24)%256);
	  result.push((temp >> 16)%256);
	  result.push((temp >> 8)%256);
	  result.push((temp)%256);
	}
	return result;
  },

  encryptDataOne:function (plainData, hashMode, encMode, IV) {
	this.encDataOne = this.encryptDataBin(plainData, hashMode, encMode, IV);
  },

  encryptDataTwo:function (plainData, hashMode, encMode, IV) {
	this.encDataTwo = this.encryptDataBin(plainData, hashMode, encMode, IV);
  },
  
  allEncryptData:function () {
	var allData = this.getTimeKey(this.timeStamp, hitrust.hexToBytes(this.aesKey.toString()), this.encDataOne, this.encDataTwo);
	return hitrust.hextob64(hitrust.KJUR.crypto.Cipher.encrypt(allData, this.publicKey,'RSAByte').toUpperCase());
  },
  
  encryptDataBin:function (plainPwd, hashMode, encMode, IV) {
	var paddedData;
	var encData;
	var ivBinary;
	var padType = 0;
	var encType = 1;
	
	if (hashMode == 1) {
		// 更換密碼用
		paddedData = hitrust.CryptoJS.enc.Hex.parse(this.md5(plainPwd));
		padType = 0;
	} else if (hashMode == 2) {
		// 目前尚未用到
		paddedData = hitrust.CryptoJS.enc.Hex.parse(this.sha256(plainPwd));
		padType = 0;
	} else {
		// 開戶純驗證密碼用
		paddedData = this.pkcs5Padding(plainPwd, 16);
		hashMode = 0;
		padType = 1;
	}

	if (encMode == 'CBC') {
		encType = 2;
		ivBinary = hitrust.CryptoJS.enc.Hex.parse(IV);
		encData = hitrust.CryptoJS.AES.encrypt(paddedData, this.aesKey, { iv: ivBinary, mode: hitrust.CryptoJS.mode.CBC, padding: hitrust.CryptoJS.pad.NoPadding });
	} else {
		encData = hitrust.CryptoJS.AES.encrypt(paddedData, this.aesKey, { mode: hitrust.CryptoJS.mode.ECB, padding: hitrust.CryptoJS.pad.NoPadding });
	}
	return this.formatEncData(encData.ciphertext.words, hashMode, padType, encType, ivBinary);
  },
  
  encryptData:function (plainPwd, hashMode, encMode, iv) {
	if (plainPwd == undefined || plainPwd == '') {
		throw new UserException('Input data is empty');
	}
	var encData;  
	if (encMode == undefined || encMode == '') {
		encData = this.encryptDataBin(plainPwd, hashMode, 'ECB', '');
	} else {
		encData = this.encryptDataBin(plainPwd, hashMode, encMode, iv);
	}
	return hitrust.hextob64(hitrust.bytesToHex(encData));
  },

  encHexText:function (hexPwd) {
    var hexPadding = this.pkcs5HexPadding(hexPwd, 16);
	var paddedData = hitrust.CryptoJS.enc.Hex.parse(hexPadding);
    var encData = hitrust.CryptoJS.AES.encrypt(paddedData, this.aesKey, { mode: hitrust.CryptoJS.mode.ECB, padding: hitrust.CryptoJS.pad.NoPadding }).toString();
    return encData;
  },
  
  pkcs5Padding:function (msg, blockSize) {
	var c = blockSize - (msg.length % blockSize);
	var pad = String.fromCharCode(c);
    for(var i = 0; i < c; i++) {
	  msg += pad;
	}
	return msg;
  },
  
  pkcs5HexPadding:function(msg, blockSize) {
	var c = blockSize - ((msg.length/2) % blockSize);
	var pad = c.toString(16);
	if (pad.length < 2) {
	  pad = '0' + pad;
	}
		
    for(var i = 0; i < c; i++) {
	  msg += pad;
	}
	return msg;
  },

  md5: function(inData) {
	if (inData == undefined || inData == '') {
		throw new UserException('Input data is empty');
	}
    return hitrust.KJUR.crypto.Util.md5(inData).toString();;
  },
  
  sha256: function(inData) {
	if (inData == undefined || inData == '') {
		throw new UserException('Input data is empty');
	}
    return hitrust.KJUR.crypto.Util.sha256(inData).toString();;
  }
};

function getNowMSecs() {
	var d = new Date();
	return d.getTime();
};

function UserException(message) {
   this.message = message;
   this.name = 'E2eeException';
}
