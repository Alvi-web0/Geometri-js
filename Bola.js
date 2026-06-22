const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus Bola");
console.log ("1.volume atau 2.luas");

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Volume Bola");
        r = parseInt(prompt("Masukan jari-jari: "));

        Volume = 4/3 * Math.PI * r * r * r;
        console.log (`volume adalah :${Volume}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas Bola");
        r = parseInt(prompt("Masukan jari-jari: "));

        luas = 4 * Math.PI * r * r;
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}