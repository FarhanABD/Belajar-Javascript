class BankAccount {
  #saldo = 0; // private property

  setor(jumlah) {
    this.#saldo += jumlah;
  }

  tarik(jumlah) {
    if (jumlah <= this.#saldo) {
      this.#saldo -= jumlah;
    } else {
      console.log('Saldo tidak cukup!');
    }
  }

  cekSaldo() {
    return `Saldo anda: Rp${this.#saldo}`;
  }
}

let akun = new BankAccount();
akun.setor(100000);
akun.tarik(30000);
console.log(akun.cekSaldo());
// Output: Saldo anda: Rp70000
// #saldo tidak bisa diakses langsung (akun.#saldo ❌ error).
