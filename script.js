const img2 = document.querySelector("#img2");
const likeIcon = document.querySelector(".fa-heart"); // bottom heart

img2.addEventListener("dblclick", function () {
  /* ========= POPUP HEART ========= */
  const heart = document.createElement("i");
  heart.classList.add("fa-solid", "fa-heart");

  heart.style.position = "absolute";
  heart.style.color = "rgb(255, 0, 98)";
  heart.style.fontSize = "80px";
  heart.style.pointerEvents = "none";
  heart.style.transform = "translate(-50%, -50%)";
  heart.style.opacity = "1";
  heart.style.transition = "opacity 0.5s ease";

  const rect = img2.getBoundingClientRect();
  heart.style.left = rect.left + rect.width / 2 + "px";
  heart.style.top = rect.top + rect.height / 2 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.style.opacity = "0";
    setTimeout(() => heart.remove(), 500);
  }, 700);

  /* ========= CHANGE BOTTOM HEART ========= */
  likeIcon.classList.remove("fa-regular");
  likeIcon.classList.add("fa-solid");
  likeIcon.style.color = "red";
});
