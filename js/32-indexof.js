let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]

console.log(mahasiswa.indexOf("Kharisman"));
console.log(mahasiswa.indexOf(undefined));
console.log(mahasiswa.indexOf("Lucky"));

// =======================================================

// Array.prototype.indexOf = function (searchElement, fromIndex = 0) {
//   const len = this.length
//   if (len === 0) return -1

//   // Tangani index negatif
//   let start = fromIndex >= 0 ? fromIndex : len + fromIndex
//   if (start < 0) start = 0

//   // Cari elemen yang cocok
//   for (let i = start; i < len; i++) {
//     if (this[i] === searchElement) {
//       return i
//     }
//   }

//   return -1
// }

// indexOf()
// │
// ├─ Tentukan posisi mulai (fromIndex)
// │
// ├─ Loop dari posisi tersebut
// │   ├─ Jika elemen === searchElement → return index
// │
// └─ Jika tidak ditemukan → return -1