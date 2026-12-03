(() => {
  "use strict";
  let images;

  function bind(element,path,defer = false) {
    if (!path || (element.id === "mapimage" && element.hasAttribute("src"))) return;
    if (!images) {
      const catalog = document.getElementById("agf-images");
      images = JSON.parse(catalog.textContent);
      catalog.remove();
    }
    const url = images[path];
    if (!url) {
      console.error("Missing packaged image: "+path);
      return;
    }
    if (defer) element.loading = "lazy";
    if (element.getAttribute("src") !== url) element.src = url;
  }

  window.AGF_IMAGE_BINDING = {bind};
})();
