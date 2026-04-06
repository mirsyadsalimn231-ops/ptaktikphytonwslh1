const dapatkanWaktu = () => {
    return new Date().toLocaleString('id-ID');
};

console.log("File 3 berhasil dimuat pada: " + dapatkanWaktu());

module.exports = dapatkanWaktu;