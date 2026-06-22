const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus jajar Genjang");
console.log ("1.Keliling atau 2.luas");

let keliling = 0;
let luas = 0;

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Keliling Jajar Genjang");
        a = parseInt(prompt("Masukan Sisi 1: "));
        b = parseInt(prompt("Masukan Sisi 2: "));

        k = a + b;
        keliling = k * 2;
        console.log (`Kelilingnya adalah :${keliling}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas jajar Genjang");
        alas = prompt("Masukan alas: ");
        tinggi = prompt("Masukan Tinggi: ");

        luas = alas * tinggi;
        console.log (`Kelilingnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}