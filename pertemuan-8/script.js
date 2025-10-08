class Mahasiswa {
  constructor(nama, nim) {
    this.nama = nama; // property
    this.nim = nim; // property
  }

  // method
  perkenalan() {
    return `Halo, nama saya ${this.nama}, NIM: ${this.nim}`;
  }
}

// Membuat object dari class Mahasiswa
let mhs1 = new Mahasiswa('Farhan', 'TI12345');
let mhs2 = new Mahasiswa('Budi', 'TI67890');

// Akses property
console.log(mhs1.nama); // Farhan
console.log(mhs2.nim); // TI67890

// Akses method
console.log(mhs1.perkenalan()); // Halo, nama saya Farhan, NIM: TI12345
console.log(mhs2.perkenalan()); // Halo, nama saya Budi, NIM: TI67890

// Definisi Class
class Buku {
  constructor(judul, penulis, tahun) {
    this.judul = judul; // property
    this.penulis = penulis; // property
    this.tahun = tahun; // property
  }

  // Method untuk menampilkan info buku
  infoBuku() {
    return `"${this.judul}" ditulis oleh ${this.penulis} pada tahun ${this.tahun}`;
  }

  // Method untuk cek apakah buku ini lama atau baru
  kategori() {
    return this.tahun < 2015 ? 'Buku Lama' : 'Buku Baru';
  }
}

// Membuat Object dari Class Buku
let buku1 = new Buku('Laskar Pelangi', 'Andrea Hirata', 2005);
let buku2 = new Buku('JavaScript Modern', 'John Doe', 2022);

// Akses Property
console.log(buku1.judul); // Laskar Pelangi
console.log(buku2.penulis); // John Doe

// Akses Method
console.log(buku1.infoBuku()); // "Laskar Pelangi" ditulis oleh Andrea Hirata pada tahun 2005
console.log(buku2.infoBuku()); // "JavaScript Modern" ditulis oleh John Doe pada tahun 2022

console.log(buku1.kategori()); // Buku Lama
console.log(buku2.kategori()); // Buku Baru

// Class Buku → cetakan untuk membuat objek buku.
// Property → judul, penulis, tahun → ciri khas dari setiap buku.
// Method → infoBuku() & kategori() → perilaku dari objek buku.
// Object → buku1 dan buku2 adalah hasil nyata dari class Buku.

class Hewan {
  constructor(nama, jenis) {
    this.nama = nama; // property
    this.jenis = jenis; // property
  }

  suara() {
    if (this.jenis === 'kucing') {
      return `${this.nama} mengeong`;
    } else if (this.jenis === 'anjing') {
      return `${this.nama} menggonggong`;
    } else {
      return `${this.nama} tidak diketahui suaranya`;
    }
  }
}

// Membuat object
let hewan1 = new Hewan('Mimi', 'kucing');
let hewan2 = new Hewan('Doggo', 'anjing');

// Akses property & method
console.log(hewan1.nama); // Mimi
console.log(hewan1.suara()); // Mimi mengeong

console.log(hewan2.nama); // Doggo
console.log(hewan2.suara()); // Doggo menggonggong
