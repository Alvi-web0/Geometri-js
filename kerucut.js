const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus kerucut");
console.log ("1.volume atau 2.luas");

const phi = 3.14;

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Volume kerucut");
        r = parseInt(prompt("Masukan jari-jari: "));
        t = parseInt(prompt("Masukan tinggi: "));

        Volume = 1/3 * phi * r * r * t;
        console.log (`volume adalah :${Volume}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas kerucut");
        r = parseInt(prompt("Masukan jari-jari: "));
        t = parseInt(prompt("Masukan tinggi: "));

        s = Math.sqrt ((r * r) + (t * t));
        luas = phi * r * (r * s)

        console.log (`garis pelukis adalah :${s}`);
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}