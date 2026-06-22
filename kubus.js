const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus kubus");
console.log ("1.volume atau 2.luas");

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Volume Kubus");
        s = parseInt(prompt("Masukan panjang rusuk Kubus(s): "));

        Volume = s * s * s;
        console.log (`volume adalah :${Volume}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas Kubus");
        s = parseInt(prompt("Masukan panjang rusuk kubuk(s): "));

        luas = 6 * s * s;
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}