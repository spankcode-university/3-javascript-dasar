let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]
let angka = [2, 4, 6, 8, 1, 3, 5, 7, 20, 10, 15]

let mahasiswaFIlter = mahasiswa.filter(function (mhs) {
    return mhs.includes('u')
})
console.log(mahasiswaFIlter);

let angkaFilter = angka.filter(function (e) {
    return e > 5
})
console.log(angkaFilter)

// =======================================================

// Array.prototype.filter = function (callback) {
//   const result = []
//   for (let i = 0; i < this.length; i++) {
//     if (callback(this[i], i, this)) {
//       result.push(this[i])
//     }
//   }
//   return result
// }

// filter()
// │
// ├─ Loop tiap elemen:
// │   ├─ Kirim elemen ke callback
// │   ├─ Jika callback return true → simpan elemen
// │   └─ Jika false → lewati
// │
// └─ Return array baru berisi elemen yang lolos