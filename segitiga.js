const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus Segitiga");
console.log ("1.Keliling atau 2.luas");

let keliling = 0;
let alas = 0;
let tinggi =0;

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Keliling segitiga");
        a = parseInt(prompt("Masukan Sisi 1: "));
        b = parseInt(prompt("Masukan Sisi 2: "));
        c = parseInt(prompt("Masukan Sisi 3: "));


        keliling = a + b + c;
        console.log (`Kelilingnya adalah :${keliling}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas segitiga");
        tinggi = parseInt(prompt("Masukan Tinggi: "));
        alas = parseInt(prompt("Masukan Alas: "));

        luas = 1/2 * alas * tinggi;
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}