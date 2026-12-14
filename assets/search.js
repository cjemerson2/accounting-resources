// Simple in-browser search over search.json (no server needed).
(function () {
  var box = document.getElementById("search-box");
  var fw = document.getElementById("framework-filter");
  var tf = document.getElementById("type-filter");
  // Resource sections on a topic page, keyed by the heading's id.
  var TYPES = [
    { id: "videos", label: "Video" },
    { id: "articles", label: "Article" },
    { id: "problem-walkthroughs", label: "Walkthrough" },
    { id: "practice-problem", label: "Practice problem" }
  ];
  var list = document.getElementById("topic-list");
  var count = document.getElementById("result-count");
  if (!box || !list) return;

  var index = [];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function score(item, terms) {
    var title = item.title.toLowerCase();
    var tags = (item.tags || []).join(" ").toLowerCase();
    var summary = (item.summary || "").toLowerCase();
    var body = (item.content || "").toLowerCase();
    var total = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i], s = 0;
      if (title.indexOf(t) > -1) s += 10;
      if (tags.indexOf(t) > -1) s += 5;
      if (summary.indexOf(t) > -1) s += 3;
      if (body.indexOf(t) > -1) s += 1;
      if (s === 0) return 0; // every word must match somewhere
      total += s;
    }
    return total;
  }

  function render() {
    var terms = box.value.toLowerCase().split(/\s+/).filter(Boolean);
    var framework = fw ? fw.value : "";
    var type = tf ? tf.value : "";
    var results = index
      .filter(function (it) { return !framework || it.framework === framework || it.framework === "Both"; })
      .filter(function (it) { return !type || (it.types || []).indexOf(type) > -1; })
      .map(function (it) { return { it: it, s: terms.length ? score(it, terms) : 1 }; })
      .filter(function (r) { return r.s > 0; })
      .sort(function (a, b) { return b.s - a.s || a.it.title.localeCompare(b.it.title); });

    list.innerHTML = results.map(function (r) {
      var it = r.it;
      var flag = it.status === "verified" ? "Verified" : "My notes";
      // With a type chosen, the title jumps straight to that section of the topic.
      var href = it.url + (type ? "#" + type : "");
      var jumps = TYPES.filter(function (t) { return (it.types || []).indexOf(t.id) > -1; })
        .map(function (t) {
          return '<a class="badge type' + (t.id === type ? " on" : "") + '" href="' + esc(it.url + "#" + t.id) + '">' + t.label + "</a>";
        }).join("");
      return '<li><a href="' + esc(href) + '">' + esc(it.title) + "</a>" +
        '<span class="badge fw">' + esc(it.framework) + "</span>" +
        '<span class="badge ' + (it.status === "verified" ? "ok" : "warn") + '">' + flag + "</span>" +
        "<br><span class=\"muted\">" + esc(it.summary) + "</span>" +
        (jumps ? '<br><span class="jumps">Jump to: ' + jumps + "</span>" : "") + "</li>";
    }).join("");
    count.textContent = results.length + (results.length === 1 ? " topic" : " topics");
  }

  fetch(box.getAttribute("data-index"))
    .then(function (r) { return r.json(); })
    .then(function (data) { index = data; render(); })
    .catch(function () { count.textContent = "Search could not load."; });

  box.addEventListener("input", render);
  if (fw) fw.addEventListener("change", render);
  if (tf) tf.addEventListener("change", render);
})();
