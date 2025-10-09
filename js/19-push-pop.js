let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]

mahasiswa.push("Tiwi", "Putri", "Anisa")
mahasiswa.pop()

console.log(mahasiswa)

// =======================================================

// Array.prototype.push = function (...items) {
//   for (let i = 0; i < items.length; i++) {
//     this[this.length] = items[i]  // tambah di indeks paling belakang
//   }
//   return this.length              // return panjang baru array
// }

// push(item)
// │
// ├─ Tambahkan item ke indeks this.length
// │
// ├─ this.length++
// │
// └─ Return nilai panjang array baru

// =======================================================

// Array.prototype.pop = function () {
//   if (this.length === 0) return undefined   // kalau kosong, return undefined
//   const lastIndex = this.length - 1
//   const lastElement = this[lastIndex]
//   delete this[lastIndex]                   // hapus elemen terakhir
//   this.length--                            // kurangi panjang array
//   return lastElement                       // return elemen yang dihapus
// }

// pop()
// │
// ├─ Jika array kosong → return undefined
// │
// ├─ Ambil elemen terakhir (this[length - 1])
// │
// ├─ Hapus elemen terakhir
// │
// ├─ Kurangi this.length
// │
// └─ Return elemen yang dihapus