// Magazines on the table: open and close the full posts.
(function () {
  var root = document.documentElement;

  document.addEventListener("DOMContentLoaded", function () {
    function setAddress(hash) { history.replaceState(null, "", hash || location.pathname + location.search); }
    function open(id) {
      var issue = document.getElementById(id);
      if (!issue || !issue.showModal) return false;
      var current = document.querySelector("dialog[open]");
      if (current) { current.dataset.moving = "yes"; current.close(); }
      issue.showModal();
      issue.scrollTop = 0;
      root.style.overflow = "hidden";
      setAddress("#" + id);
      return true;
    }

    document.addEventListener("click", function (event) {
      var link = event.target.closest('a[href^="#issue-"]');
      if (link && open(link.getAttribute("href").slice(1))) { event.preventDefault(); return; }
      var close = event.target.closest(".close");
      if (close && close.closest("dialog").open) { event.preventDefault(); close.closest("dialog").close(); return; }
      if (event.target.matches("dialog[open]")) event.target.close(); // a click outside the page
    });
    document.querySelectorAll("dialog").forEach(function (issue) {
      issue.addEventListener("close", function () {
        if (issue.dataset.moving) { delete issue.dataset.moving; return; }
        root.style.overflow = "";
        setAddress("");
      });
    });

    // A link such as yoursite/#issue-3 opens that post directly.
    if (/^#issue-\d+$/.test(location.hash)) open(location.hash.slice(1));
  });
})();
