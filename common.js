const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lines = s => s.split("\n").map(x => x.trim()).filter(Boolean);
(function(){
  const pages = [["Careers","careers"],["Skills","skills"],["Resume","resume"],["Interview","interview"],["Projects","projects"],["Register","register"]];
  const here = (location.pathname.split("/").pop() || "index").replace(".html","");
  const root = document.documentElement;
  try{ const t = localStorage.getItem("theme"); if(t) root.dataset.theme = t; }catch(_){}
  $("#site-header").innerHTML = '<a class="logo" href="index.html" style="text-decoration:none;color:inherit">ECE CareerConnect</a><nav>' +
    pages.map(p => '<a href="' + p[1] + '.html"' + (here === p[1] ? ' aria-current="page"' : '') + '>' + p[0] + '</a>').join("") +
    '</nav><button id="theme" aria-label="Switch light or dark theme">Theme</button>';
  $("#site-footer").innerHTML = "ECE CareerConnect. A student project.";
  $("#theme").onclick = () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try{ localStorage.setItem("theme", root.dataset.theme); }catch(_){}
  };
})();
