let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]

let newArr = mahasiswa.slice(1, 3) // ambil index 1 sampai sebelum 3

console.log(newArr)

// =======================================================

// Array.prototype.slice = function (start = 0, end = this.length) {
//   const result = []
//   for (let i = start; i < end; i++) {
//     result.push(this[i])
//   }
//   return result
// }

// slice(start, end)
// │
// ├─ Buat array baru result[]
// │
// ├─ Loop dari start → sebelum end
// │   └─ Tambahkan tiap elemen ke result
// │
// └─ Return result (array baru, tidak ubah aslinya)