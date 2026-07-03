const isEdge = (function () {
  return window.navigator.userAgent.indexOf("Edg") !== -1;
})();

export default isEdge;
