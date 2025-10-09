let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]

let angkaKaliDua = angka.map(function(e) {
    return e * 2
})

console.log(angkaKaliDua)

// =======================================================

// Array.prototype.map = function (callback) {
//   const result = []
//   for (let i = 0; i < this.length; i++) {
//     result.push(callback(this[i], i, this))
//   }
//   return result
// }

// map()
// │
// ├─ Loop tiap elemen:
// │   ├─ Kirim elemen ke callback
// │   ├─ Ambil hasil dari callback
// │   └─ Masukkan hasil ke array baru
// │
// └─ Return array baru hasil transformasi