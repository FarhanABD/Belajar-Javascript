// menampilkan hello world
// alert('Hello World');

let penjumlahan = 10 + 20;
// penjumlahan = 10;
window.alert(penjumlahan);

// Menampilkan Nilai Variabel
let nama = 'Andi';
let nama_belakang = 'Arfian';
console.log(`Nama saya ${nama} ${nama_belakang}`);

// //  Menampilkan Data dalam Bentuk Objek dan Array
let user = { nama: 'Budi', umur: 25, pekerjaan: 'Programmer', alamat: 'Surabaya' };
console.log(user);

let nama_lengkap = 'M farhan abdillah';
let umur = 24;
let pekerjaan = 'Programmer & Staff IT';
console.log('Nama: ' + nama_lengkap + ', Usia: ' + umur + ', Pekerjaan: ' + pekerjaan);

// Menampilkan Data dalam Bentuk String dengan Variabel
// let nama_asli = 'Andi';
// let umur = 30;
// let pekerjaan = 'programmer';
// console.log(`Nama: ${nama_asli}, Umur: ${umur}, Pekerjaan: ${pekerjaan}`);

console.error('Ini adalah error');
// window.alert('Ini adalah alert');
console.warn('Ini adalah peringatan');

function showAlert() {
  console.log('Ini adalah log dari button');
  alert('Ini adalah alert dari button');
}

// Menggunakan true / false pada variable
// let dijual = true;
// let Tidakdijual = false;
// console.log(`apakah mobil ini dijual ? ${dijual}`);

// Menampilkan Pesan Kesalahan dan Peringatan
// console.error('Ini adalah pesan error!');
// console.warn('Ini adalah pesan peringatan!');

// text content
document.getElementById('myH1').textContent = 'Hello World';
document.getElementById('myP').textContent = 'Belajar DOM';

//menerima user input
let username;
document.getElementById('my-submit').onclick = function () {
  username = document.getElementById('my-input').value;
  window.alert(username); // menampilkan username dengan console log
  document.getElementById('myP').textContent = `Hello ${username}`;
};
// menghitung luas lingkaran
function hitungLuas() {
  const pi = 3.14; // konstanta pi
  const radius = document.getElementById('radius').value; // mengambil input jari-jari
  if (radius && radius > 0) {
    // cek apakah input valid
    const luas = pi * radius * radius; // menghitung luas lingkaran
    document.getElementById('result').innerText = `Luas Lingkaran: ${luas.toFixed(2)}`; // tampilkan hasil
    window.alert(`Luas Lingkaran: ${luas.toFixed(2)}`);
  } else {
    document.getElementById('result').innerText = 'Masukkan jari-jari yang valid!';
  }
}

function hitungLuasPersegiPanjang() {
  const panjang = document.getElementById('panjang').value;
  const lebar = document.getElementById('lebar').value;

  if (panjang && lebar && panjang > 0 && lebar > 0) {
    const luas = panjang * lebar;
    // document.getElementById('result').innerText = `Luas Persegi Panjang: ${luas}`;
    console.log(`Luas Persegi Panjang: ${luas}`);
  } else {
    document.getElementById('result').innerText = 'Masukkan panjang dan lebar yang valid!';
  }
}

// penerapan property checked
function checkStatus() {
  const checkbox = document.getElementById('myCheckbox');
  if (checkbox.checked) {
    alert('Checkbox dicentang.');
  } else {
    alert('Checkbox tidak dicentang.');
  }
}

// penerapan for loop
// for (let i = 0; i < 5; i++) {
//   console.log(i); // Output: 0, 1, 2, 3, 4
// }

// // penerapan function
// function tambah(a, b) {
//   return a + b;
// }
// console.log(tambah(5, 10)); // Output: 15

// function luasPersegiPanjang(panjang, lebar) {
//   return panjang * lebar;
// }
// console.log(luasPersegiPanjang(5, 10)); // Output: 50

// penerapan array
const buah = ['Apel', 'Pisang', 'Jeruk'];
const makanan = ['Mie Goreng', 'Nasi Goreng', 'Mie Ayam'];
console.log(buah + makanan); // Output: ["Apel", "Pisang", "Jeruk"]
// // akses elemn array
// console.log(buah[0]); // Output: Apel
// console.log(buah[2]); // Output: Jeruk
// // Menghapus Elemen Terakhir Array (Menggunakan pop)
// buah.pop();
// console.log(buah); // Output: ["Apel", "Pisang", "Jeruk"]
// //  Menggabungkan Dua Array (Menggunakan concat)
// const sayur = ['Wortel', 'Bayam'];
// const makanan = buah.concat(sayur);
// console.log(makanan); // Output: ["Apel", "Pisang", "Jeruk", "Wortel", "Bayam"]
// //  Mengurutkan Array (Menggunakan sort)
// const angka2 = [3, 1, 4, 1, 5, 9];
// angka2.sort();
// console.log(angka2); // Output: [1, 1, 3, 4, 5, 9]

// penerapan DOM Navigation
// .firstElementChild
// .lastElementChild
// .nextElementSibling
// .previousElementSibling
// .parentElement
// .children
const fruits = document.getElementById('fruits');
const vegetable = document.getElementById('vegetable');
const dessert = document.getElementById('dessert');

// fruits.children[1].textContent = 'Mangga';
// console.log('Daftar buah:', fruits.innerHTML);
// console.log('Daftar sayuran:', vegetable.innerHTML);
// console.log('Daftar dessert:', dessert.innerHTML);

const fruitsList = document.createElement('li');
fruitsList.textContent = 'Mangga';
fruits.appendChild(fruitsList);

// fruits.removeChild(fruits.lastElementChild);

// penerapan manipulasi HTML Fungsi untuk menambahkan jumlah baru ke dalam daftar todo
function addTodo() {
  const todoInput = document.getElementById('todoInput');
  const todoText = todoInput.value.trim();

  if (todoText === '') {
    alert('Please enter a task!');
    return;
  }

  // Membuat elemen <li> baru untuk jumlah todo
  const newTodo = document.createElement('li');
  newTodo.textContent = todoText;

  // Menambahkan event listener untuk menandai jumlah sebagai selesai jika diklik
  newTodo.addEventListener('click', function () {
    newTodo.classList.toggle('completed');
  });

  // Menambahkan tombol hapus untuk setiap jumlah
  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete';
  deleteButton.style.marginLeft = '10px';
  deleteButton.addEventListener('click', function () {
    newTodo.remove();
  });

  // Memasukkan tombol hapus ke dalam jumlah todo
  newTodo.appendChild(deleteButton);

  // Menambahkan jumlah baru ke dalam daftar todo
  const todoList = document.getElementById('todoList');
  todoList.appendChild(newTodo);

  // Mengosongkan input setelah jumlah ditambahkan
  todoInput.value = '';
}

// Panggil fungsi saat dokumen selesai dimuat
document.addEventListener('DOMContentLoaded', counterProgram);

// Memperbarui jam setiap detik
setInterval(updateClock, 1000);
updateClock();

//
let name = prompt('Masukkan Nama Anda :');
window.alert(name);
