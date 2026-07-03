export const isMobileOrPad = () => {
  const ua = navigator.userAgent || window.opera;
  const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  const isAndroidOrOtherMobile = /android|Mobile|Silk/i.test(ua);
  return isIOS || isAndroidOrOtherMobile;
};
export const isInApp = () => {
  const ua = navigator.userAgent || "";
  const isLineIAB = /Line\/\d/i.test(ua);
  const isFbInApp = /FBAN|FBAV|FB_IAB/i.test(ua);
  const isInstagram = /Instagram/i.test(ua);
  const isThreads = /Threads/i.test(ua);
  const isTeamsIAB = /Teams|TeamsMobile|Microsoft\sTeams/i.test(ua);
  return isLineIAB || isFbInApp || isInstagram || isThreads || isTeamsIAB;
};
