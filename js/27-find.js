let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]

let mahasiswaFind = mahasiswa.find(function (mhs) {
    return mhs.includes('a')
})

console.log(mahasiswaFind)

// =======================================================

// Array.prototype.find = function (callback) {
//   for (let i = 0; i < this.length; i++) {
//     if (callback(this[i], i, this)) {
//       return this[i]
//     }
//   }
//   return undefined
// }

// find()
// │
// ├─ Loop tiap elemen:
// │   ├─ Kirim elemen ke callback
// │   ├─ Jika callback return true
// │   │   └─ STOP → return elemen itu
// │   └─ Kalau belum true → lanjut
// │
// └─ Jika tidak ada → return undefined