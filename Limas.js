const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus limas");
console.log ("1.volume atau 2.luas");

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Volume limas");
        lalas = parseInt(prompt("Masukan luas alas: "));
        t = parseInt(prompt("Masukan tinggi: "));

        Volume = 1/3 * lalas * t;
        console.log (`volume adalah :${Volume}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas limas");
        lalas = parseInt(prompt("Masukan luas alas: "));
        lselubung = parseInt(prompt("Masukan luas selubung: "));

        luas = lalas + lselubung;
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}