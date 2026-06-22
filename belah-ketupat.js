const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus Belah ketupat");
console.log ("1.Keliling atau 2.luas");

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Keliling Belah Ketupat");
        sisi = parseInt(prompt("Masukan Sisi: "));

        keliling = sisi * 4;
        console.log (`Kelilingnya adalah :${keliling}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas Belah ketupat");
        d1 = parseInt(prompt("Masukan diagonal 1: "));
        d2 = parseInt(prompt("Masukan diagonal 2: "));

        luas = 1/2 * d1 * d2;
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}