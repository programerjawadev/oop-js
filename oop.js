class Produk{
    constructor(nama,harga){
        this.nama = nama;
        this.harga = harga;
    }
    deskripsi(){
        return `${this.nama} seharga ${this.harga} `
    }
}
class Makanan extends Produk{
    constructor(nama,harga,kadaluarsa){
        super(nama,harga);
        this.kadaluarsa = kadaluarsa;
    }
    deskripsi(){
        return `${this.nama} seharga ${this.harga} kadaluarsa pada ${this.kadaluarsa}`
    }
}
class Minuman extends Produk{
    constructor(nama,harga,volume){
        super(nama,harga);
        this.volume = volume;
    }
    deskripsi(){
        return `${this.nama} seharga ${this.harga} dengan volume ${this.volume}`
    }
}

class Toko{
    #diskon = 0.1;
    constructor(namaToko){
        this.namaToko = namaToko;
        this.produkList = [];
    }
    tambahProduk(produk){
        this.produkList.push(produk);
    }
    tampilProduk() {
        console.log(`tampil produk ${this.namaToko}`);
        this.produkList.forEach((p,i) => {
            console.log(`${i+1}. ${p.deskripsi()}`)
        })
    }
    hitungTotal(){
        let total = this.produkList.reduce((acc,curn) => acc + curn.harga)
        return total - this.#hitungDiskon(total);
    }
    #hitungDiskon(total){
        return total * this.#diskon
    }
}
let tokoSaya = new Toko("Toko Programer");
tokoSaya.tambahProduk(new Makanan("roti",15000,"10-8-2005"));
tokoSaya.tambahProduk(new Minuman("arak",30000,500));
tokoSaya.tampilProduk();
console.log(`total belanja setelah diskon Rp ${tokoSaya.hitungTotal()}`)