function sayHello(namaAwal = "Jainal", namaAkhir = "Nabil") {
    alert("Selamat datang, " + namaAwal + " " + namaAkhir + ".")
}

// sayHello("Lucky", "Abdillah")
// sayHello("Jainal", "Abdillah")
// sayHello("Pandu", "Abdillah")

function menghitungVolumeKubus(sisi) {
    let volume = sisi * sisi * sisi
    return volume
}

kubus1 = menghitungVolumeKubus(3)
kubus2 = menghitungVolumeKubus(5)

function jumlahkanVolumeDuaBuahKubus(kubusA, kubusB) {
    return menghitungVolumeKubus(kubusA) + menghitungVolumeKubus(kubusB)
}

// alert(jumlahkanVolumeDuaBuahKubus(3, 5))

// function test(){
//     if(true) {
//         var x = 10;
//     }
//     console.log(x); // 10 → masih bisa diakses karena function scope
// }

// test()

// const generateNumber = 10
// generateNumber = 20

// console.log(generateNumber)

function factorial(n) {
    if (n == 0) return 1
    return n * factorial(n - 1)
}

// let faktorialLima = factorial(5)
// let faktorialLima = return 5 * factorial(4)
// let faktorialLima = return 5 * (4 * factorial(3))
// let faktorialLima = return 5 * (4 * (3 * factorial(2)))
// let faktorialLima = return 5 * (4 * (3 * (2 * factorial(1))))
// let faktorialLima = return 5 * (4 * (3 * (2 * 1 * (1))))

// let faktorialLima = return 5 * (4 * (3 * (2 * 1)))
// let faktorialLima = return 5 * (4 * (3 * (2)))
// let faktorialLima = return 5 * (4 * (6))
// let faktorialLima = return 5 * (24)
// let faktorialLima = return 120

function factorial2(number) {
    let hasil = 1
    for (let x = number; x >= 1; x--) {
        hasil *= x
    }
    return hasil
}

// let x = confirm('')
// console.log(x)

// Function declaration, bisa dipanggil sebelum inisiasi (hoisting)
// willYouMarryMe()
// function willYouMarryMe() {
//     let marry = confirm('Will you marry me, darling?')
//     if (!marry) willYouMarryMe()
// }

// let marry = confirm('Will you marry me, darling?')
// while (marry == false) {
//     marry = confirm('Will you marry me, darling?')
// }

// Function expression, tidak bisa dipanggil sebelum inisiasi
// willYouMarryMe()
let willYouMarryMe = function () {
    let marry = confirm('Will you marry me, darling?')
    if (!marry) willYouMarryMe()
}


