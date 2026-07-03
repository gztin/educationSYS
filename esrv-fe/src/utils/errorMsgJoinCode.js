export default function errorMsgJoinCode({ msg, code } = {}) {
  const result = { msg: "系統維護中，請稍後再試，或請洽臨櫃辦理。" };

  if (msg && typeof msg === "string") {
    result.msg = msg;
  }

  if (code) {
    if (typeof code === "number" || typeof code === "string") {
      result.code = code;
    }
  }
  return `${result.msg}` + `${result.code ? `(${result.code})` : ""}`;
}
