let angka = [1,2,3]

const angkaSome = angkaBaru.some(function(e) {
    return e % 2 == 0
})

const angkaEvery = angkaBaru.every(function(e) {
    return e % 2 == 0
})

console.log(angkaSome)
console.log(angkaEvery)

// =======================================================

// Array.prototype.some = function (callback) {
//   for (let i = 0; i < this.length; i++) {
//     if (callback(this[i], i, this)) {
//       return true
//     }
//   }
//   return false
// }

// some()
// │
// ├─ Loop tiap elemen:
// │   ├─ Kirim ke callback
// │   ├─ Jika callback return true
// │   │   └─ STOP → return true
// │   └─ Jika belum true → lanjut
// │
// └─ Kalau tidak ada yang true → return false

// =======================================================

// Array.prototype.every = function (callback) {
//   for (let i = 0; i < this.length; i++) {
//     if (!callback(this[i], i, this)) {
//       return false
//     }
//   }
//   return true
// }

// every()
// │
// ├─ Loop tiap elemen:
// │   ├─ Kirim ke callback
// │   ├─ Jika callback return false
// │   │   └─ STOP → return false
// │   └─ Jika semua true → lanjut
// │
// └─ Kalau semua true → return true