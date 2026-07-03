// 滑動至第一個.has-error-message
export function scrollToFirstError() {
  const firstErrorEl = document.querySelector(".has-error-message");
  if (firstErrorEl) {
    firstErrorEl.scrollIntoView({ behavior: "auto", block: "center" });
  }
}
