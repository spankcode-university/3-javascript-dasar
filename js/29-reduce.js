let angka = [1,2,3]
let angkaReduce = angka.reduce(function (a, c) {
    return a + c
})

console.log(angkaReduce)
// console.log(angkaReduce / angka.length)

// =======================================================

// Array.prototype.reduce = function (callback, initialValue) {
//   let accumulator = initialValue
//   for (let i = 0; i < this.length; i++) {
//     accumulator = callback(accumulator, this[i], i, this)
//   }
//   return accumulator
// }

// reduce()
// │
// ├─ Inisialisasi accumulator = initialValue
// ├─ Loop tiap elemen:
// │   ├─ accumulator = callback(accumulator, elemen)
// │   └─ lanjut ke elemen berikut
// │
// └─ Return accumulator terakhir