let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]

console.log(mahasiswa.includes('Pandu'))
console.log(mahasiswa.includes('Lucky'))

// =======================================================

// Array.prototype.includes = function (searchElement, fromIndex = 0) {
//   const len = this.length
//   if (len === 0) return false

//   // Tangani index negatif
//   let start = fromIndex >= 0 ? fromIndex : len + fromIndex
//   if (start < 0) start = 0

//   // Cek tiap elemen mulai dari start
//   for (let i = start; i < len; i++) {
//     if (this[i] === searchElement || (Number.isNaN(this[i]) && Number.isNaN(searchElement))) {
//       return true
//     }
//   }

//   return false
// }

// includes()
// │
// ├─ Tentukan posisi mulai (fromIndex)
// │
// ├─ Loop dari posisi tersebut
// │   ├─ Bandingkan tiap elemen dengan searchElement
// │   └─ Jika sama → return true
// │
// └─ Jika tidak ditemukan → return false