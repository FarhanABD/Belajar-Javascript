class Kendaraan {
  constructor(merek, tahun) {
    this.merek = merek;
    this.tahun = tahun;
  }

  // method abstraksi: user cukup pakai, tidak tahu detail dalamnya
  infoKendaraan() {
    return `Kendaraan: ${this.merek}, Tahun: ${this.tahun}`;
  }
}

let mobil = new Kendaraan('Toyota', 2020);
console.log(mobil.infoKendaraan());
// Output: Kendaraan: Toyota, Tahun: 2020
// User cukup panggil infoKendaraan() tanpa tahu detail logikanya.
