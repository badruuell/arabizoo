// Gambar animasi hewan: dipilih dari emoji, kecuali nama yang punya gambar sendiri
const GAMBAR_KHUSUS = {"Burung nasar":"nasar.svg","Bunglon":"bunglon.svg"};
// Gerakan sesuai cara hewan bergerak
const GERAK = {
  terbang:["Burung nasar","Burung beo","Elang","Burung hantu","Merpati","Kupu-kupu","Lebah","Nyamuk","Kelelawar"],
  renang:["Lumba-lumba","Hiu","Paus","Gurita","Cumi-cumi","Ikan","Anjing laut","Bebek","Angsa","Buaya","Berang-berang"],
  lompat:["Kelinci","Kanguru","Belalang","Tupai","Monyet"],
  rayap:["Ular berbisa","Ular","Kadal","Kura-kura","Semut","Kepik","Kumbang","Kepiting","Kungkang","Bunglon","Landak"]
};
function gambarHewan(emoji, nama){
  const kode = [...emoji].map(c=>c.codePointAt(0)).filter(n=>n!==0xfe0f).map(n=>n.toString(16)).join("-");
  const file = GAMBAR_KHUSUS[nama] || kode+".webp";
  const gerak = Object.keys(GERAK).find(k=>GERAK[k].includes(nama)) || "jalan";
  return `<img class="hewan gerak-${gerak}" src="assets/hewan/${file}" alt="${nama}" width="192" height="192" loading="lazy" decoding="async" onerror="this.replaceWith('${emoji}')">`;
}
function sapaHewan(el){el.classList.remove("disapa");void el.offsetWidth;el.classList.add("disapa");}
