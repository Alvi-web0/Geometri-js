const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus Persegi panjang");
console.log ("1.Keliling atau 2.luas");

let keliling = 0;
let luas = 0;
let panjang = 0;
let lebar = 0;

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Keliling Persegi panjang");
        panjang = parseInt(prompt("Masukan panjang: "));
        lebar = parseInt(prompt("Masukkan lebar: "));

        k = panjang + lebar;
        keliling = k * 2;
        console.log (`Kelilingnya adalah :${keliling}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas Persegi panjang");
        panjang = prompt("Masukan panjang: ");
        lebar = prompt("masukkan lebar: ");

        luas = panjang * lebar;
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba")
    }
}