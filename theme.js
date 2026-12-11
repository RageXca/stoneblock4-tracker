// theme.js — deferred; the critical one-liner is inlined in <head> before CSS
// to prevent flash of un-themed content. This file handles the picker UI only.

window.SB4Theme = {
  apply: function (name) {
    document.documentElement.dataset.theme = name;
    localStorage.setItem("sb4-theme", name);
    document.querySelectorAll(".theme-select").forEach(function (s) { s.value = name; });
  },
  current: function () {
    return localStorage.getItem("sb4-theme") || "stoneblock";
  }
};

document.addEventListener("DOMContentLoaded", function () {
  var saved = window.SB4Theme.current();
  document.querySelectorAll(".theme-select").forEach(function (sel) {
    sel.value = saved;
    sel.addEventListener("change", function (e) { window.SB4Theme.apply(e.target.value); });
  });
});
