function revealLinkedDetails(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    return target;
  }
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link) revealLinkedDetails(link.hash);
});

function followDetailsHash() {
  revealLinkedDetails(location.hash)?.scrollIntoView();
}

window.addEventListener("hashchange", followDetailsHash);
followDetailsHash();
