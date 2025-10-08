document.getElementById('myNama').textContent = 'Farhan Abdillah';
document.getElementById('myPekerjaan').textContent = 'Belajar DOM';
document.getElementById('myUsia').textContent = '20 Tahun';

document.getElementsByClassName('kotak')[0].style.backgroundColor = 'lightblue';
document.getElementsByClassName('kotak')[1].style.backgroundColor = 'lightblue';

document.getElementsByClassName('kotak1')[0].textContent = 'Kotak 1';

// contoh aritmatika
let a = 10;
let b = 5;
let c = 6;
let penjumlahan = a - b - c;
window.alert(`Hasil penjumlahan a + b + c = ${penjumlahan}`);

// Hitung luas segitiga
let alas = 10;
let tinggi = 5;
let luasSegitiga = 0.5 * alas * tinggi;
window.alert(`Luas Segitiga: ${luasSegitiga}`);

// contoh increment dan decrement
let x = 5;
x++; // increment
console.log(`Nilai x setelah increment: ${x}`);
x--; // decrement
console.log(`Nilai x setelah decrement: ${x}`);

// membuat program digital clock
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;
  hours = hours ? hours : 12;

  const formattedHours = hours < 10 ? '0' + hours : hours;
  const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
  const formattedSeconds = seconds < 10 ? '0' + seconds : seconds;

  document.getElementById('hours').textContent = formattedHours;
  document.getElementById('minutes').textContent = formattedMinutes;
  document.getElementById('seconds').textContent = formattedSeconds;
  document.getElementById('ampm').textContent = ampm;
}

window.onload = function () {
  updateClock();
  setInterval(updateClock, 1000);
};

function counterProgram() {
  let count = 0;

  const countlabel = document.getElementById('countlabel');
  const increasedBtn = document.getElementById('increasedBtn');
  const decreasedBtn = document.getElementById('decreasedBtn');
  const resetBtn = document.getElementById('resetBtn');

  increasedBtn.onclick = function () {
    count++;
    countlabel.textContent = count;
  };

  decreasedBtn.onclick = function () {
    count--;
    countlabel.textContent = count;
  };

  resetBtn.onclick = function () {
    count = 0;
    countlabel.textContent = count;
  };
}
counterProgram();
