let namaMhs = "Jainal"
let umurMhs = 41
let lulus = true
let IPSemester = [3.60, 3.75, 4.00, 4.00]

function hitungIPK(ips) {
    let total = 0
    for (let i = 0; i < ips.length; i++) {
        total += ips[i]
    }
    return total / ips.length
}

// console.log(hitungIPK(IPSemester))

// let mhs1 = ["Jainal", 41, true, [3.60, 3.75, 4.00, 4.00]]
// console.log(hitungIPK(mhs1[3]))

let mhsObject = {
    nama: "Jainal Arthur Sibuea",
    sks: 41,
    lulus: true,
    IPSemester: [3.60, 3.75, 4.00, 4.00],
    hitungIPK: function () {
        // let objectIni = this
        let total = 0
        let IPSemester = this.IPSemester
        for (let index = 0; index < IPSemester.length; index++) {
            total += IPSemester[index]
        }
        return total / IPSemester.length
    }
}

function buatObjectMahasiswa(nama, nim, email) {
    let mhs = {}
    mhs.nama = nama
    mhs.nim = nim
    mhs.email = email
    mhs.penumpang = []
    mhs.tambahPenumpang = function (nama) {
        mhs.penumpang.push(nama)
    }
    return mhs
}

let mhs1 = buatObjectMahasiswa('Jainal', '4342411004', 'luckyabdillah00@gmail.com')
let mhs2 = buatObjectMahasiswa('Nabil', '4342411004', 'luckyabdillah00@gmail.com')
let mhs3 = buatObjectMahasiswa('Pandu', '4342411004', 'luckyabdillah00@gmail.com')
let mhs4 = buatObjectMahasiswa('Rizky', '4342411004', 'luckyabdillah00@gmail.com')

function Mahasiswa(nama, nim, email) {
    this.nama = nama
    this.nim = nim
    this.email = email
    this.tambahPenumpang = function() {
        this.kapasitas += 1
    }
}

mhs1Baru = new Mahasiswa('Pandu', '4342411004', 'luckyabdillah00@gmail.com')
