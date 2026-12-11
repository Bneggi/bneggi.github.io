var button = document.getElementById("copy");

button.addEventListener("click", function () {
  var text = document.getElementById("address").textContent;
  navigator.clipboard.writeText(text).then(function () {
    button.textContent = "Copied";
    setTimeout(function () {
      button.textContent = "Copy";
    }, 1500);
  });
});
