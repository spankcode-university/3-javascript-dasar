let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]
let angka = [2, 4, 6, 8, 1, 3, 5, 7, 20, 10, 15]

let mahasiswaConcatAngka = mahasiswa.concat(angka)
console.log(mahasiswaConcatAngka)

// =======================================================

// Array.prototype.concat = function (...arrays) {
//   // Salin array asli dulu
//   const result = [...this]

//   // Loop tiap argumen yang dikirim
//   for (let arr of arrays) {
//     // Jika argumen adalah array, gabungkan isinya
//     if (Array.isArray(arr)) {
//       for (let el of arr) {
//         result.push(el)
//       }
//     } else {
//       // Jika bukan array, langsung push nilainya
//       result.push(arr)
//     }
//   }

//   // Kembalikan array baru (tidak mengubah array asal)
//   return result
// }

// concat()
// │
// ├─ Buat array baru berisi salinan array asal
// │
// ├─ Loop tiap argumen:
// │   ├─ Jika argumen array → push tiap elemennya
// │   └─ Jika bukan array → push langsung nilainya
// │
// └─ Return array baru (gabungan)