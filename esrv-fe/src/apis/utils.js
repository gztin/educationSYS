import { useRouter } from "vue-router";
import { setErrorMessage } from "@/stores/errorHandler";
const router = useRouter();

export const errorMsg = (msg) => {
  setErrorMessage(msg);
};

/** 跳轉到403 error page */
export const to403Page = () => {
  router.push({ name: "403Page" });
};

/** 跳轉到404 error page */
export const to404Page = () => {
  router.push({ name: "404Page" });
};

/* 加解密 */
import CryptoJS from "crypto-js";
import JSEncrypt from "jsencrypt";
import { useStorage } from "@/utils/useStorage";
const { getSession } = useStorage();

// 產生隨機 RSA 公私鑰
export const generateRSAKey = () => {
  const encrypt = new JSEncrypt({ default_key_size: 2048 });
  encrypt.getKey();
  return {
    privateKey: encrypt.getPrivateKey(),
    publicKey: encrypt.getPublicKey(),
  };
};

// 格式化公鑰為 PEM 格式
export const formatPublicKeyToPEM = (base64Key) => {
  return `-----BEGIN PUBLIC KEY-----\n${base64Key}\n-----END PUBLIC KEY-----`;
};

export const removePemHeaderFooter = (pem) => {
  return pem
    .replace(/-----BEGIN PUBLIC KEY-----\n?/, "")
    .replace(/\n?-----END PUBLIC KEY-----/, "")
    .replace(/\n/g, ""); // 移除換行
};

// 生成隨機 AES 金鑰
const generateAESKey = (length = 16) => {
  const wordArrayKey = CryptoJS.lib.WordArray.random(length);
  return CryptoJS.enc.Hex.stringify(wordArrayKey); // 返回字符串格式
};

// RSA 加密 (PKCS1)
const encryptWithRSA = (data, publicKeyPem) => {
  const encrypt = new JSEncrypt();
  encrypt.setPublicKey(publicKeyPem);
  return encrypt.encrypt(data); // JSEncrypt 預設使用 PKCS1 (與 Java 端匹配)
};

// RSA 解密 (PKCS1)
const decryptWithRSA = (encryptedData, privateKeyPem) => {
  try {
    const decrypt = new JSEncrypt();
    decrypt.setPrivateKey(privateKeyPem);
    return decrypt.decrypt(encryptedData);
  } catch (error) {
    throw new Error("RSA 解密失敗");
  }
};

// AES 加密
const encryptDataWithAES = (data, aesKey) => {
  return CryptoJS.AES.encrypt(data, CryptoJS.enc.Hex.parse(aesKey), {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7,
  }).toString();
};

// AES 解密
const decryptDataWithAES = (encryptedData, aesKey) => {
  const bytes = CryptoJS.AES.decrypt(
    encryptedData,
    CryptoJS.enc.Hex.parse(aesKey),
    {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    }
  );
  return bytes.toString(CryptoJS.enc.Utf8);
};

// RSA 簽章 (SHA256)
// const createSignature = (data, privateKeyPem) => {
//   const encrypt = new JSEncrypt();
//   encrypt.setPrivateKey(privateKeyPem);
//   return encrypt.sign(data, CryptoJS.SHA256, "sha256"); // 必須確保 SHA256
// };

const createSignature2 = (data, privateKeyPem) => {
  const encrypt = new JSEncrypt();
  encrypt.setPrivateKey(privateKeyPem);
  const sig = encrypt.sign(data, CryptoJS.SHA256, "sha256");

  const keyBitsLength = encrypt.key.n.toString(16).length * 4;
  // 解碼base64 -> bytes
  const rawBytes = base64ToUint8Array(sig);

  // 補256
  const fixedBytes = padTo256Bytes(rawBytes);

  const fixedSignatureBase64 = bytesToBase64(fixedBytes);
  const sigBytes = base64ToUint8Array(sig);
  console.log({
    data: data,
    privateKeyPem: privateKeyPem,
    signature: sig,
    "sigantrue byte length": sigBytes.length,
    "First byte (hex) :0x": sigBytes[0].toString(16).padStart(2, "0"),
    keyBitsLength: keyBitsLength,
    printHex: printHex(sigBytes),
  });
  if (sigBytes.length === 255) {
    console.warn("Signature is 255 bytes");
  }

  return fixedSignatureBase64;
};

// async function createSignature3(data, privateKeyPem) {
//   //1. 將PEM 轉成 CryptoKey
//   const pem = privateKeyPem
//     .replace("-----BEGIN RSA PRIVATE KEY-----", "")
//     .replace("-----END RSA PRIVATE KEY-----", "")
//     .replace(/\n/g, "");
//   console.log("pem", pem);
//   const keyData = window.atob(pem);

//   const keyArray = new Uint8Array([...keyData].map((c) => c.charCodeAt(0)));

//   const key = await window.crypto.subtle.importKey(
//     "pkcs8",
//     keyArray.buffer,
//     {
//       name: "RSASSA-PKCS1-V1_5",
//       hash: { name: "SHA-256" },
//     },
//     false,
//     ["sign"]
//   );

//   //2. Sign
//   const enc = new TextEncoder().encode(data);
//   const signature = await window.crypto.subtle.sign(
//     "RSASSA-PKCS1-V1_5",
//     key,
//     enc
//   );

//   //3. 轉base64
//   return btoa(String.fromCharCode(...new Uint8Array(signature)));
// }

function base64ToUint8Array(base64) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

function padTo256Bytes(bytes) {
  if (bytes.length === 256) return bytes;
  const padded = new Uint8Array(256);
  padded.set(bytes, 256 - bytes.length);
  return padded;
}

function bytesToBase64(bytes) {
  let binStr = "";
  for (let i = 0; i < bytes.length; i++) {
    binStr += String.fromCharCode(bytes[i]);
  }
  return btoa(binStr);
}

function printHex(bytes) {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// RSA 驗證簽章 (SHA256)
const verifySignature = (data, signature, base64PublicKey) => {
  const encrypt = new JSEncrypt();
  const publicKeyPEM = formatPublicKeyToPEM(base64PublicKey);
  encrypt.setPublicKey(publicKeyPEM);
  return encrypt.verify(data, signature, CryptoJS.SHA256);
};

// 加密資料
export const encryptData = (inputData) => {
  const rsaPrivateKey = getSession("rsaPrivateKey");
  const servicePubKey = formatPublicKeyToPEM(getSession("pubKey"));
  const aesKey = generateAESKey(); // AES 密鑰為字符串格式
  console.log("aesKey", aesKey);
  const stringifiedData = JSON.stringify(inputData);
  // AES key 加密
  const data = encryptDataWithAES(stringifiedData, aesKey);
  // 後端 RSA 公鑰加密 AES 金鑰
  const token = encryptWithRSA(aesKey, servicePubKey);
  // 前端 RSA 私鑰簽章
  const signature = createSignature2(data, rsaPrivateKey);
  return { data, token, signature };
};

// 解密資料
export const decryptData = (encryptedResponse) => {
  const { data, token, signature } = encryptedResponse;
  const rsaPrivateKey = getSession("rsaPrivateKey");
  const servicePubKey = formatPublicKeyToPEM(getSession("pubKey"));
  try {
    // 後端 RSA 公鑰驗證簽章
    const isSignatureValid = verifySignature(data, signature, servicePubKey);
    if (!isSignatureValid) {
      throw new Error("Invalid signature");
    }
    // 前端 RSA 私鑰解密 AES 金鑰
    const aesKey = decryptWithRSA(token, rsaPrivateKey);
    // AES key 解密
    const decryptedData = decryptDataWithAES(data, aesKey);
    return JSON.parse(decryptedData);
  } catch (error) {
    console.error("Decryption or signature verification failed:", error);
    throw error;
  }
};
