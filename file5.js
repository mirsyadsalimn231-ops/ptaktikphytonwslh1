const math = require('./file1');
const waktu = require('./file3');
const cetakUser = require('./file4');

console.log("=== SISTEM TESTING DIMULAI ===");
console.log("Waktu sekarang:", waktu());
console.log("Hasil 5 + 10 =", math.tambah(5, 10));
console.log("Hasil 5 x 10 =", math.kali(5, 10));
console.log("------------------------------");
cetakUser();
console.log("=== TESTING SELESAI ===");