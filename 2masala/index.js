function oyna(user) {
  const tanlovlar = ["tosh", "qaychi", "qogoz"];
  const kom = tanlovlar[Math.floor(Math.random() * 3)];

  let natija = "";

  if (user === kom) natija = "Durrang";
  else if (
    (user === "tosh" && kom === "qaychi") ||
    (user === "qaychi" && kom === "qogoz") ||
    (user === "qogoz" && kom === "tosh")
  ) natija = "Siz yutdingiz!";
  else natija = "Kompyuter yutdi!";

  document.getElementById("natija").textContent =
    "Kompyuter: " + kom + " | " + natija;
}
