let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]

let mahasiswaFind = mahasiswa.find(function (mhs) {
    return mhs.includes('a')
})

console.log(mahasiswaFind)