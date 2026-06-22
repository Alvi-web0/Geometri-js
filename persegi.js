const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus Persegi");
console.log ("1.Keliling atau 2.luas");

let keliling = 0;
let luas = 0;
let sisi =0;

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Keliling Persegi");
        sisi = prompt("Masukan Sisi: ");


        keliling = 4 * sisi;
        console.log (`Kelilingnya adalah :${keliling}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas Persegi");
        sisi = prompt("Masukan Sisi: ");

        luas = sisi * sisi;
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}