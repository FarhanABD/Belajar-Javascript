// Contoh Switch Case Sederhana (Hari)

let hari = 'Minggu';

switch (hari) {
  case 'Senin':
    console.log('Awal minggu kerja');
    break;
  case 'Jumat':
    console.log('Akhir minggu kerja');
    break;
  case 'Sabtu':
  case 'Minggu':
    console.log('Akhir pekan / libur');
    break;
  default:
    console.log('Hari biasa');
}

function getName() {
  let name = document.getElementById('name').value;
  let alamat = document.getElementById('alamat').value;
  let usia = document.getElementById('usia').value;
  console.log('nama anda adalah ' + name + ' alamat anda di ' + alamat + ' dan usia anda ' + usia);
}

function hitungLuas() {
  const pi = 3.14; // konstanta pi
  const radius = document.getElementById('radius').value; // mengambil input jari-jari
  if (radius && radius > 0) {
    // cek apakah input valid
    const luas = pi * radius * radius; // menghitung luas lingkaran
    document.getElementById('result').innerText = `Luas Lingkaran: ${luas.toFixed(1)}`; // tampilkan hasil
    window.alert(`Luas Lingkaran: ${luas.toFixed(1)}`);
  } else {
    document.getElementById('result').innerText = 'Masukkan jari-jari yang valid!';
    window.alert('Masukkan jari-jari yang valid!');
  }
}
