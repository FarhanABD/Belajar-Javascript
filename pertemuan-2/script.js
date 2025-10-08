// penerapan function
// menampilkan alert sederhana
function tampilkanAlert() {
  window.alert('Halo! Ini adalah pesan dari window.alert');
}

alert('Halo! Ini adalah pesan dari window.alert');

let a = 10;
let b = 20;
window.alert(a + b);

// 1. Menampilkan teks sederhana
let tim = { nama: 'Manchester United', kota: 'Manchester' };
console.log(tim);

// 2. Menampilkan variabel
let nama = 'Budi Santoso';
let usia = 30;
console.log(nama + usia);

// 3. Menampilkan data dalam bentuk objek
let orang = {
  namaDepan: 'Ani',
  namaBelakang: 'Wijaya',
  pekerjaan: 'Desainer Grafis',
  kota: 'Surabaya',
};
console.log(orang);

// 4. Menampilkan data dalam bentuk array
// let buah = ['Apel', 'Pisang', 'Jeruk', 'Mangga'];
// console.log(buah);

// 5. Menampilkan data dalam bentuk string dengan variabel (template literals)
// let produk = 'Laptop';
// let harga = 12000000;
// console.log(`Produk yang Anda pilih adalah ${produk} dengan harga Rp${harga}.`);

// 6. Menampilkan pesan kesalahan (error)
// console.error('Terjadi kesalahan! Data tidak dapat dimuat.');

// 7. Menampilkan pesan peringatan (warning)
// console.warn('Peringatan: Beberapa fitur mungkin tidak berfungsi dengan baik.');

// Contoh lain: Menampilkan beberapa data sekaligus
// let x = 10;
// let y = 20;
// console.log('Nilai x:', x, 'Nilai y:', y);

function ubahWarna() {
  // Mengubah teks pada elemen ID "judul"
  const judul = document.getElementById('judul');
  judul.textContent = 'Warna Telah Diubah';

  // Mengubah warna semua elemen dengan class "kotak"
  const kotakList = document.getElementsByClassName('kotak');
  for (let i = 0; i < kotakList.length; i++) {
    kotakList[i].style.backgroundColor = '#ff0000';
  }
}

document.getElementById('header').innerText = 'Belajar DOM';
// contoh penerapan Documents
// document.getElementById() mengembalikan SATU elemen (atau null jika tidak ditemukan)
const paragrafSatu = document.getElementById('paragraf-satu');
const tombolUbahTeks = document.getElementById('tombolUbahTeks');

// Mengakses elemen berdasarkan ClassName
// document.getElementsByClassName() mengembalikan HTMLCollection (mirip array) dari elemen
const semuaTeksInfo = document.getElementsByClassName('teks-info');
const tombolUbahWarna = document.getElementById('tombolUbahWarna');

// --- Penerapan untuk document.getElementById() ---
// Mengubah teks dari elemen dengan ID 'paragraf-satu'
if (paragrafSatu) {
  // Pastikan elemen ditemukan sebelum memanipulasinya
  console.log("Elemen 'paragraf-satu' ditemukan:", paragrafSatu);

  // Menambahkan event listener ke tombol untuk mengubah teks paragraf ID
  if (tombolUbahTeks) {
    tombolUbahTeks.addEventListener('click', () => {
      paragrafSatu.textContent = "Teks paragraf dengan ID 'paragraf-satu' telah diubah oleh JavaScript!";
      paragrafSatu.style.backgroundColor = '#ffe0b2'; // Mengubah warna latar belakang juga
    });
  }
} else {
  console.warn("Elemen dengan ID 'paragraf-satu' tidak ditemukan!");
}

// --- Penerapan untuk document.getElementsByClassName() ---

// Mengubah warna latar belakang semua elemen dengan kelas 'teks-info'
if (semuaTeksInfo.length > 0) {
  // Pastikan ada elemen dengan kelas tersebut
  console.log("Elemen dengan kelas 'teks-info' ditemukan:", semuaTeksInfo);

  // Menambahkan event listener ke tombol untuk mengubah warna semua paragraf kelas
  if (tombolUbahWarna) {
    tombolUbahWarna.addEventListener('click', () => {
      // Melakukan iterasi (perulangan) pada setiap elemen dalam HTMLCollection
      for (let i = 0; i < semuaTeksInfo.length; i++) {
        semuaTeksInfo[i].style.backgroundColor = '#bbdefb'; // Mengubah warna latar belakang
        semuaTeksInfo[i].textContent = "Teks ini dari kelas 'teks-info' telah diubah!";
      }
    });
  }
} else {
  console.warn("Tidak ada elemen dengan kelas 'teks-info' ditemukan!");
}

// contoh kalkulator sederhana JS
// Mengambil referensi elemen-elemen HTML
const angka1Input = document.getElementById('angka1');
const angka2Input = document.getElementById('angka2');
const hasilSpan = document.getElementById('hasil');

const tombolTambah = document.getElementById('tambah');
const tombolKurang = document.getElementById('kurang');
const tombolKali = document.getElementById('kali');
const tombolBagi = document.getElementById('bagi');

// Fungsi untuk melakukan perhitungan
function hitung(operator) {
  // Mengambil nilai dari input dan mengubahnya menjadi angka (float)
  const angka1 = parseFloat(angka1Input.value);
  const angka2 = parseFloat(angka2Input.value);

  let hasil;

  // Memeriksa apakah input adalah angka yang valid
  if (isNaN(angka1) || isNaN(angka2)) {
    hasilSpan.textContent = 'Input tidak valid!';
    hasilSpan.style.color = 'red'; // Ubah warna teks hasil menjadi merah
    return; // Hentikan fungsi jika input tidak valid
  }

  hasilSpan.style.color = '#28a745'; // Kembalikan warna teks hasil ke hijau jika valid

  // Melakukan operasi aritmatika berdasarkan operator
  switch (operator) {
    case 'tambah':
      hasil = angka1 + angka2;
      break;
    case 'kurang':
      hasil = angka1 - angka2;
      break;
    case 'kali':
      hasil = angka1 * angka2;
      break;
    case 'bagi':
      if (angka2 === 0) {
        hasilSpan.textContent = 'Tidak bisa dibagi nol!';
        hasilSpan.style.color = 'red';
        return;
      }
      hasil = angka1 / angka2;
      break;
    default:
      hasil = 'Operator tidak dikenal';
  }

  // Menampilkan hasil ke elemen span dengan ID 'hasil'
  hasilSpan.textContent = hasil;
}

// Menambahkan event listener ke setiap tombol operator
tombolTambah.addEventListener('click', () => hitung('tambah'));
tombolKurang.addEventListener('click', () => hitung('kurang'));
tombolKali.addEventListener('click', () => hitung('kali'));
tombolBagi.addEventListener('click', () => hitung('bagi'));

window.onload = function () {
  updateClock();
  setInterval(updateClock, 1000);
};

// contoh penerapan dom navigation
const selected = document.getElementById('selected');

function clearHighlights() {
  document.querySelectorAll('.item, .container').forEach((el) => {
    el.classList.remove('highlight');
  });
}
function highlightParent() {
  clearHighlights();
  const parent = selected.parentElement;
  parent.classList.add('highlight');
}
function highlightNext() {
  clearHighlights();
  const next = selected.nextElementSibling;
  if (next) {
    next.classList.add('highlight');
  } else {
    alert('Tidak ada elemen setelahnya');
  }
}
function highlightPrevious() {
  clearHighlights();
  const prev = selected.previousElementSibling;
  if (prev) {
    prev.classList.add('highlight');
  } else {
    alert('Tidak ada elemen sebelumnya');
  }
}
function highlightFirstChild() {
  clearHighlights();
  const first = selected.parentElement.firstElementChild;
  first.classList.add('highlight');
}
function highlightLastChild() {
  clearHighlights();
  const last = selected.parentElement.lastElementChild;
  last.classList.add('highlight');
}

// penerapan if statement
let age = 10;
let tinggi = 150;

if (age >= 18 && tinggi >= 160) {
  console.log('Anda Termasuk Tinggi');
} else {
  console.log('Anda Pendek');
}

let score = 100;
let absensi = 10;
if (score >= 90) {
  console.log('Nilai Anda: A');
} else if (score >= 80) {
  console.log('Nilai Anda: B');
} else if (score >= 70) {
  console.log('Nilai Anda: C');
} else if (score >= 60) {
  console.log('Nilai Anda: D');
} else {
  console.log('Nilai Anda: E');
}

// penerapan looping while loop
// let usernames = 'farhan';
// while (usernames === '') {
//   // usernames = window.prompt('Masukkan username');
//   usernames = window.alert('Masukkan username');
// }
// console.log(usernames);

// penerapan looping while loop dengan if else condition
// let login = false;
// let nama_pengguna;
// let password;

// while (!login) {
//   nama_pengguna = window.prompt('Masukkan username');
//   password = window.prompt('Masukkan password');

//   if (nama_pengguna === 'admin' && password === 'password') {
//     login = true;
//     console.log('Selamat datang, ' + nama_pengguna);
//   } else {
//     console.log('Username atau password salah. Silakan coba lagi.');
//   }
// }

// penerapan looping dengan do while condition
// let i = 0;
// do {
//   console.log(i); // Output: 0, 1, 2, 3, 4
//   i++;
// } while (i < 5);

// Menghitung total belanja dengan loop
// let cart = [
//   { name: 'Laptop', price: 15000000, quantity: 1 },
//   { name: 'Mouse', price: 250000, quantity: 2 },
//   { name: 'Keyboard', price: 500000, quantity: 1 },
//   { name: 'Keyboard', price: 500000, quantity: 1 },
//   { name: 'Keyboard', price: 500000, quantity: 1 },
// ];

// let total = 0;
// for (let jumlah of cart) {
//   total += jumlah.price * jumlah.quantity;
// }
// console.log('Total Belanja:', total); // Output: Total Belanja: 16000000

// Menghitung jumlah siswa yang lulus
// let grades = [85, 62, 75, 90, 58, 78, 69, 88];
// let passCount = 0;

// for (let grade of grades) {
//   if (grade >= 70) {
//     passCount++;
//   }
// }
// console.log('Jumlah Siswa yang Lulus:', passCount); // Output: Jumlah Siswa yang Lulus: 5

// Menampilkan notifikasi tugas yang sudah telat
// let tasks = [
//   { name: 'Submit report', dueDate: '2024-11-01', completed: false },
//   { name: 'Prepare presentation', dueDate: '2024-11-10', completed: true },
//   { name: 'Update website', dueDate: '2024-11-05', completed: false },
// ];

// let today = new Date('2024-11-16');

// for (let task of tasks) {
//   let dueDate = new Date(task.dueDate);
//   if (dueDate < today && !task.completed) {
//     console.log(`Tugas "${task.name}" sudah lewat tenggat waktu!`);
//   }
// }
// Output:
// Tugas "Submit report" sudah lewat tenggat waktu!
// Tugas "Update website" sudah lewat tenggat waktu!
