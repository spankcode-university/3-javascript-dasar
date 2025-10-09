let angka = [2, 4, 6, 8, 1, 3, 5, 7, 20, 10, 15]

angka.sort() // diurutkan sebagai string

console.log(angka)

angka.sort(function (a, b){ // pakai compare function
    return b - a
})

console.log(angka)

// =======================================================

// Array.prototype.sort = function (compareFn) {
//   // Implementasi asli jauh lebih kompleks,
//   // tapi secara konsep, mirip bubble sort sederhana.
//   for (let i = 0; i < this.length - 1; i++) {
//     for (let j = 0; j < this.length - i - 1; j++) {
//       if (compareFn(this[j], this[j + 1]) > 0) {
//         const temp = this[j]
//         this[j] = this[j + 1]
//         this[j + 1] = temp
//       }
//     }
//   }
//   return this
// }

// sort(compareFn)
// │
// ├─ Ambil dua elemen (a, b)
// │   ├─ Panggil compareFn(a, b)
// │   ├─ Jika hasil < 0 → a sebelum b
// │   ├─ Jika hasil > 0 → a sesudah b
// │   └─ Jika hasil = 0 → posisi tetap
// │
// ├─ Ulangi sampai semua elemen terurut
// └─ Return array yang sama (sudah diubah urutannya)