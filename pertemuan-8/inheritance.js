class Hewan {
  constructor(nama) {
    this.nama = nama;
  }

  makan() {
    return `${this.nama} sedang makan`;
  }
}

// Pewarisan ditandai dengan keyword 'extends'
class Kucing extends Hewan {
  suara() {
    return `${this.nama} mengeong`;
  }
}

let kucing = new Kucing('Mimi');
console.log(kucing.makan()); // Mimi sedang makan
console.log(kucing.suara()); // Mimi mengeong
