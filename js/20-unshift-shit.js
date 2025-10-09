let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]

mahasiswa.unshift("Tiwi", "Putri", "Anisa")
mahasiswa.shift()

console.log(mahasiswa)

// =======================================================

// Array.prototype.unshift = function (...items) {
//   const count = items.length
//   // Geser semua elemen ke kanan
//   for (let i = this.length - 1; i >= 0; i--) {
//     this[i + count] = this[i]
//   }
//   // Masukkan item baru di depan
//   for (let j = 0; j < count; j++) {
//     this[j] = items[j]
//   }
//   return this.length
// }

// unshift(item)
// │
// ├─ Hitung jumlah item baru
// │
// ├─ Geser semua elemen lama ke kanan sebanyak item baru
// │
// ├─ Masukkan item baru ke indeks awal (0, 1, ...)
// │
// ├─ Update this.length
// │
// └─ Return panjang array baru

// =======================================================

// Array.prototype.shift = function () {
//   if (this.length === 0) return undefined
//   const first = this[0]
//   // Geser semua elemen ke kiri
//   for (let i = 1; i < this.length; i++) {
//     this[i - 1] = this[i]
//   }
//   this.length-- // kurangi panjang array
//   return first
// }

// shift()
// │
// ├─ Jika array kosong → return undefined
// │
// ├─ Simpan elemen pertama
// │
// ├─ Geser semua elemen ke kiri (i → i - 1)
// │
// ├─ Kurangi this.length
// │
// └─ Return elemen pertama yang dihapus