// Satu method, tapi perilakunya bisa berbeda di tiap class turunan.
class Burung {
  terbang() {
    return 'Burung bisa terbang';
  }
}

class Ayam extends Burung {
  terbang() {
    return 'Ayam tidak bisa terbang tinggi';
  }
}

class Elang extends Burung {
  terbang() {
    return 'Elang terbang tinggi di langit';
  }
}

let ayam = new Ayam();
let elang = new Elang();

console.log(ayam.terbang()); // Ayam tidak bisa terbang tinggi
console.log(elang.terbang()); // Elang terbang tinggi di langit
//Sama-sama punya terbang(), tapi hasilnya beda sesuai class.
