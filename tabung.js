const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus tabung");
console.log ("1.volume atau 2.luas");

const phi = 3.14; 

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Volume tabung");
        r = parseInt(prompt("Masukan jari-Jari: "));
        t = parseInt(prompt("Masukan tinggi: "));

        Volume = phi * r * r * t;
        console.log (`volume adalah :${Volume}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas tabung");
        r = parseInt(prompt("Masukan jari-jari: "));
        t = parseInt(prompt("Masukan tinggi: "));

        luas = 2 * phi * r * (r + t);
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}