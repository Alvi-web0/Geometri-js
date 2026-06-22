const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Prisma segitiga");
console.log ("1.volume atau 2.luas");

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Volume prisma segitiga");
        lalas = parseInt(prompt("Masukan Luas alas: "));
        t = parseInt(prompt("Masukan Tinggi: "));

        Volume = lalas * t;
        console.log (`volume adalah :${Volume}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas Prisma segitiga");
        lalas = parseInt(prompt("Masukan Luas Alas: "));
        kalas = parseInt(prompt("Masukan keliling Alas: "));
        t = parseInt(prompt("Masukan tinggi: "));

        luas = 2 * lalas * kalas * t;
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}