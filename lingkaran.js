const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus Lingkaran");
console.log ("1.Keliling atau 2.luas");

const phi = 3.14;

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Keliling Lingkaran");
        r = parseInt(prompt("Masukan jari-jari: "));

        keliling = 2 * phi * r;
        console.log (`Kelilingnya adalah :${keliling}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas Lingkaran");
        r = parseInt(prompt("Masukan jari-jari: "));

        luas = phi * r * r;
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}