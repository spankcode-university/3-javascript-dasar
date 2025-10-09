let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]

function loopingMahasiswa(element, index, array) {
    console.log('Mahasisa ' + (index + 1) + ': ' + element)
    console.log(array)
}

mahasiswa.forEach(function (element, index, array) {
    console.log('Mahasisa ' + (index + 1) + ': ' + element)
    console.log(array)
})
// mahasiswa.forEach(loopingMahasiswa)

// =======================================================

// Array.prototype.forEach = function (callback) {
//   for (let i = 0; i < this.length; i++) {
//     callback(this[i], i, this)
//   }
// }

// forEach()
// │
// ├─ Loop tiap elemen:
// │   ├─ Kirim elemen ke callback
// │   └─ Callback dijalankan (console.log, dll)
// │
// └─ Tidak mengembalikan nilai (return undefined)
