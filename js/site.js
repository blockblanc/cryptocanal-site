// cryptocanal.org — small behaviours, no libraries.
(function () {
  // menu: burger on phones, click-to-open groups on touch screens
  var nav = document.querySelector(".nav");
  var burger = document.querySelector(".nav__burger");
  if (burger) burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".nav__trigger").forEach(function (b) {
    b.addEventListener("click", function (e) {
      var g = b.parentElement, was = g.classList.contains("open");
      document.querySelectorAll(".nav__group.open").forEach(function (x) { x.classList.remove("open"); x.firstElementChild.setAttribute("aria-expanded", "false"); });
      if (!was) { g.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
      e.stopPropagation();
    });
  });
  document.addEventListener("click", function () {
    document.querySelectorAll(".nav__group.open").forEach(function (x) { x.classList.remove("open"); x.firstElementChild.setAttribute("aria-expanded", "false"); });
  });
  // mark the current page in the menu
  var here = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
  document.querySelectorAll(".nav__drop a").forEach(function (a) {
    var p = new URL(a.href, location.href);
    if (p.host === location.host && (p.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/") === here) a.setAttribute("aria-current", "page");
  });

  // videos: <button class="video__frame" data-yt="VIDEO_ID"> loads YouTube only after a click
  document.querySelectorAll("[data-yt]").forEach(function (el) {
    var id = el.getAttribute("data-yt");
    if (!el.style.backgroundImage) el.style.backgroundImage = "url(https://i.ytimg.com/vi/" + id + "/hqdefault.jpg)";
    el.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true; f.title = el.getAttribute("aria-label") || "Video";
      el.appendChild(f);
    }, { once: true });
  });

  // copy buttons: <button data-copy="text">Copy</button>
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-copy"), old = b.textContent;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).catch(function () {
        var ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
      }).then(function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = old; }, 1500); });
    });
  });
  // QR toggles: <button data-qr>QR</button> inside a .coin row that holds a .coin__qr picture
  document.querySelectorAll("[data-qr]").forEach(function (b) {
    b.addEventListener("click", function () { b.closest(".coin").classList.toggle("show-qr"); });
  });

  // contact form: no server. It opens the visitor's own mail app with the message filled in.
  var form = document.querySelector("form[data-mailto]");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var subject = "[" + (d.get("topic") || "General") + "] message from " + (d.get("name") || "the website");
    var body = (d.get("message") || "") + "\n\n" + (d.get("name") || "") + "\n" + (d.get("email") || "");
    location.href = "mailto:" + form.getAttribute("data-mailto") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
})();
