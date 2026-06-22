const prompt = require("prompt-sync")();

console.log ("Mari Menghitung Rumus layang Layang");
console.log ("1.Keliling atau 2.luas");

while (true) {
    pilihan = prompt ("Masukkan Pilihan: ");

    if (pilihan == "1") {
        console.log ("oke, Mari Menghitung Keliling layang layang");
        p = parseInt(prompt("Masukan Sisi p: "));
        q = parseInt(prompt("Masukan Sisi q: "));


        keliling = 2 * (p + q);
        console.log (`Kelilingnya adalah :${keliling}`);
        break;
    } else if (pilihan == "2") {
        console.log ("oke, Mari Menghitung Luas layang");
        d1 = parseInt(prompt("Masukan diagonal 1: "));
        d2 = parseInt(prompt("Masukan diagonal 2: "));

        luas = 1/2 * (d1 + d2);
        console.log (`luasnya adalah :${luas}`);
        break;
    } else {
        console.log ("Apa coba😒")
    }
}