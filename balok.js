const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus Balok");
console.log ("1.volume atau 2.luas");

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Volume Balok");
        p = parseInt(prompt("Masukan panjang : "));
        l = parseInt(prompt("Masukan lebar: "));
        t = parseInt(prompt("Masukan tinggi: "));

        Volume = p * l * t;
        console.log (`volume adalah :${Volume}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas balok");
        p = parseInt(prompt("Masukan panjang : "));
        l = parseInt(prompt("Masukan lebar: "));
        t = parseInt(prompt("Masukan tinggi: "));

        luas = 2 * ((p * l ) + (p * t) + (l * t));
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}