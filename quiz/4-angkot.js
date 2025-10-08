let penumpangReal = ['Jainal', 'Risman', 'Nabil']

function tambahPenumpang(namaPenumpang, arrayPenumpang) {
    // Kalau angkot kosong, naik dan duduk di kursi pertama. Return array penumpang
    if (arrayPenumpang.length == 0) {
        arrayPenumpang.push(namaPenumpang)
        return arrayPenumpang
    } else {
        // Kalau nama penumpang sama, tampilkan pesan "{namaPenumpang} sudah ada di dalam angkot" dan return array penumpang
        // for (let i = 0; i < arrayPenumpang.length; i++) {
        //     if (arrayPenumpang[i] == namaPenumpang) {
        //         console.log(namaPenumpang + ' sudah ada di dalam angkot')
        //         return arrayPenumpang
        //     }
        // }
        if (arrayPenumpang.includes(namaPenumpang)) {
            console.log(namaPenumpang + ' sudah ada di dalam angkot')
            return arrayPenumpang
        }

        // Jika tidak ada yang sama, maka:
        // 1. Jika ada kursi yang kosong karena penumpang turun, maka penumpang baru duduk di kursi tersebut.
        // for (let i = 0; i < arrayPenumpang.length; i++) {
        //     let penumpangSekarang = arrayPenumpang[i]
        //     if (penumpangSekarang == undefined) {
        //         arrayPenumpang[i] = namaPenumpang
        //         return arrayPenumpang
        //     }
        // }

        let penumpangUndefined = arrayPenumpang.indexOf(undefined)
        if (penumpangUndefined != -1) {
            arrayPenumpang[penumpangUndefined] = namaPenumpang
            return arrayPenumpang
        }
        // 2. Jika tidak, maka penumpang duduk di kursi paling akhir
        arrayPenumpang.push(namaPenumpang)
        return arrayPenumpang
    }
}

function hapusPenumpang(namaPenumpang, arrayPenumpang) {
    if (arrayPenumpang.length == 0) {
        return 'Angkot masih kosong'
    } else {
        for (let i = 0; i < arrayPenumpang.length; i++) {
            if (arrayPenumpang[i] == namaPenumpang) {
                arrayPenumpang[i] = undefined
                // return arrayPenumpang
                return arrayPenumpang.filter(function (e) {
                    return e != undefined
                })
            }
        }
        return namaPenumpang + ' tidak ada di dalam angkot'
    }
}

// penumpangReal = hapusPenumpang('Risman', penumpangReal)
// penumpangReal = hapusPenumpang('Jainal', penumpangReal)

// function rapihkanPenumpang(arrayPenumpang) {
//     indexUndefined = arrayPenumpang.indexOf(undefined)
//     let slicedPenumpang = arrayPenumpang.slice(indexUndefined + 1, arrayPenumpang.length + 1)
//     let splicedPenumpang = arrayPenumpang.splice(indexUndefined, 1, slicedPenumpang)
//     return splicedPenumpang
// }
