function tampilkanNama() {
  const nama = document.getElementById('nama').value;
  document.getElementById('hasil').innerText = nama ? `Halo, ${nama}!` : 'Silakan masukkan nama';
}

function hitungLuasPersegiPanjang() {
  const panjang = document.getElementById('panjang').value;
  const lebar = document.getElementById('lebar').value;

  if (panjang && lebar && panjang > 0 && lebar > 0) {
    const luas = panjang * lebar;
    document.getElementById('result').innerText = `Luas Persegi Panjang: ${luas}`;
  } else {
    document.getElementById('result').innerText = 'Masukkan panjang dan lebar yang valid!';
  }
}
// IF Statement 1 kondisi sederhana
function cekUmur() {
  const umur = document.getElementById('umur').value;
  let hasil = '';

  if (umur >= 18) {
    hasil = 'Kamu sudah dewasa.';
  } else if (umur > 0) {
    hasil = 'Kamu masih anak-anak.';
  } else {
    hasil = 'Masukkan umur yang valid!';
  }

  document.getElementById('hasilUmur').innerText = hasil;
}

// IF Statement 2 kondisi kompleks
function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  let hasil = '';

  // if dengan 2 kondisi (harus benar semua / AND)
  if (username === 'admin' && password === '12345') {
    hasil = '✅ Login Berhasil!';
  } else {
    hasil = '❌ Login Gagal! Username atau password salah.';
  }

  document.getElementById('hasilLogin').innerText = hasil;
}

// IF Statement dengan operator kompleks
function cekDiskon() {
  let isMember = document.getElementById('isMember').checked;
  let totalBelanja = parseInt(document.getElementById('totalBelanja').value);
  let kantong = document.getElementById('kantong').checked;
  let hasil = '';

  if (isMember || totalBelanja >= 100000 || !kantong) {
    hasil = `Selamat, Anda mendapatkan diskon 10% 🎉 dan total belanja anda jadi ${totalBelanja + 2000}`;
  } else if (!isMember && totalBelanja >= 80000) {
    hasil = 'Anda mendapatkan potongan ongkir 5% 🚚';
  } else {
    hasil = 'Maaf, Anda tidak mendapatkan diskon.';
  }

  document.getElementById('hasilDiskon').innerText = hasil;
}
// contoh loop
function tampilAngka() {
  let hasil = '';
  for (let i = 1; i <= 5; i++) {
    hasil += i + ' ';
  }
  document.getElementById('hasilLoop').innerText = hasil;
}
// contoh while loop dan IF untuk menghitung total belanja
function hitungBelanja() {
  let total = 0;
  let harga;

  // while loop: terus minta input sampai user memasukkan 0
  while (true) {
    harga = parseInt(prompt('Masukkan harga barang (0 untuk selesai):'));

    if (isNaN(harga) || harga < 0) {
      alert('Masukkan harga yang valid!');
      continue;
    }

    if (harga === 0) break; // keluar dari loop jika user mengetik 0

    total += harga; // tambahkan harga ke total
  }

  let pesan = `Total belanja Anda: Rp${total}`;

  // Cek diskon
  if (total >= 500000) {
    let diskon = total * 0.1;
    total = total - diskon;
    pesan += `\nAnda mendapatkan diskon 10%! Total setelah diskon: Rp${total}`;
  }

  alert(pesan);
}
// Do while untuk tebak angka
function tebakAngka() {
  const angkaBenar = 7;
  let tebakan;

  do {
    tebakan = parseInt(prompt('Tebak angka antara 1 sampai 10:'));

    if (isNaN(tebakan)) {
      alert('Masukkan angka yang valid!');
      continue;
    }

    if (tebakan < angkaBenar) {
      alert('Terlalu kecil, coba lagi!');
    } else if (tebakan > angkaBenar) {
      alert('Terlalu besar, coba lagi!');
    }
  } while (tebakan !== angkaBenar);

  alert('🎉 Selamat! Tebakanmu benar: ' + angkaBenar);
}

// contoh do while sederhana
// Inisialisasi variabel
let i = 0;
let teks = '';

// Do...while loop
do {
  teks += 'Angka ' + i + '<br>';
  i++;
} while (i < 5);

// Menampilkan hasil ke halaman HTML
document.getElementById('hasilSederhana').innerHTML = teks;
