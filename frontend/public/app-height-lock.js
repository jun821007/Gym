(function () {
  "use strict";

  /** PWA 螢幕與 layout viewport 落差；上限避免首屏誤算撐出大塊假留白 */
  var GAP_MAX_PX = 48;

  function layoutScreenGap(viewportHeight) {
    if (!window.matchMedia("(display-mode: standalone)").matches) return 0;
    var screenH = Math.max(window.screen.width || 0, window.screen.height || 0);
    if (!screenH || viewportHeight < screenH * 0.8) return 0;
    var gap = Math.max(0, Math.round(screenH - viewportHeight));
    return Math.min(gap, GAP_MAX_PX);
  }

  function apply() {
    var vv = window.visualViewport;
    var h = vv ? vv.height : window.innerHeight;
    var top = vv ? vv.offsetTop : 0;
    var gap = layoutScreenGap(h);

    document.documentElement.style.setProperty(
      "--app-vv-offset-top",
      top + "px",
    );
    document.documentElement.style.setProperty(
      "--app-layout-screen-gap",
      gap + "px",
    );
    document.documentElement.style.setProperty("--app-height", h + "px");

    // 清掉舊版 height-lock／sheet 殘留的 inline 高與 overflow，改由 CSS 鎖視窗
    if (document.documentElement.style.height) {
      document.documentElement.style.height = "";
    }
    if (document.body) {
      if (document.body.style.height) document.body.style.height = "";
      if (document.body.style.overflow) document.body.style.overflow = "";
    }
  }

  apply();
  window.addEventListener("resize", apply);
  window.addEventListener("orientationchange", function () {
    setTimeout(apply, 100);
    setTimeout(apply, 350);
  });
  window.addEventListener("pageshow", apply);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") apply();
  });
  window.addEventListener("gym-layout-reflow", apply);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", apply);
    window.visualViewport.addEventListener("scroll", apply);
  }
})();
