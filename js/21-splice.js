let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]

// mahasiswa.splice(2, 1)
mahasiswa.splice(2, 1, "Pandu Baru")

console.log(mahasiswa)

// =======================================================

// const arr = ['a', 'b', 'c', 'd']
// arr.splice(1, 2, 'x', 'y') // dari index 1, hapus 2, lalu tambah 'x','y'
// console.log(arr) // ['a', 'x', 'y', 'd']

// Array.prototype.splice = function (start, deleteCount, ...items) {
//   const removed = []
//   // ambil elemen yang dihapus
//   for (let i = start; i < start + deleteCount; i++) {
//     removed.push(this[i])
//   }
//   // buat array baru gabungan:
//   const left = this.slice(0, start)
//   const right = this.slice(start + deleteCount)
//   const newArr = [...left, ...items, ...right]
  
//   // salin hasil baru ke this (mutasi asli)
//   this.length = 0
//   for (let i = 0; i < newArr.length; i++) {
//     this[i] = newArr[i]
//   }
//   return removed
// }

// splice(start, deleteCount, ...items)
// │
// ├─ Simpan elemen yang akan dihapus → removed[]
// │
// ├─ Ambil bagian kiri (sebelum start)
// │
// ├─ Ambil bagian kanan (setelah start + deleteCount)
// │
// ├─ Gabungkan:
// │   left + items + right → array baru
// │
// ├─ Salin hasil baru ke array asli (mutasi)
// │
// └─ Return removed[]
