const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus trapesium");
console.log ("1.Keliling atau 2.luas");

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Keliling trapesium");
        a = parseInt(prompt("Masukan Sisi 1: "));
        b = parseInt(prompt("Masukan Sisi 2: "));
        c = parseInt(prompt("Masukan Sisi 3: "));
        d = parseInt(prompt("Masukan Sisi 4: "));


        keliling = a + b + c + d;
        console.log (`Kelilingnya adalah :${keliling}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas trapesium");
        a = parseInt(prompt("Masukan sisi 1: "));
        b = parseInt(prompt("Masukan sisi 2: "));
        tinggi = parseInt(prompt("Masukan sisi tinggi: "));

        luas = 1/2 * (a + b) * tinggi;
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}