function showSidebar(event) {
  event.preventDefault();
  event.stopPropagation();
  const sidebar = document.querySelector(".sidebar");
  sidebar.style.display = "flex";
  document.body.style.overflow = "hidden";
  return false;
}

function hideSidebar(event) {
  event.preventDefault();
  event.stopPropagation();
  const sidebar = document.querySelector(".sidebar");
  sidebar.style.display = "none";
  document.body.style.overflow = "auto";
  return false;
}
