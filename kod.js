// 1
const dolarHesapla = (tl, kur) => tl / kur;

function s1() {
    let tl = Number(document.getElementById("tl").value);
    let kur = Number(document.getElementById("kur").value);
    let sonuc = dolarHesapla(tl, kur);
    document.getElementById("sonuc1").innerHTML =
        "Para: " + tl + " TL<br>Dolar kuru: " + kur + " TL<br>Sonuç: " + sonuc + " Dolar";
}

// 2
const kdvliFiyatHesapla = (fiyat, kdv) => fiyat + (fiyat * kdv / 100);

function s2() {
    let fiyat = Number(document.getElementById("kdvFiyat").value);
    let kdv = Number(document.getElementById("kdvOran").value);
    let toplam = kdvliFiyatHesapla(fiyat, kdv);
    document.getElementById("sonuc2").innerHTML =
        "Ürün fiyatı: " + fiyat + " TL<br>KDV oranı: %" + kdv + "<br>KDV dahil fiyat: " + toplam + " TL";
}

// 3
const indirimHesapla = (fiyat, oran) => {
    let indirim = fiyat * oran / 100;
    let yeniFiyat = fiyat - indirim;
    return [indirim, yeniFiyat];
};

function s3() {
    let fiyat = Number(document.getElementById("indFiyat").value);
    let oran = Number(document.getElementById("indOran").value);
    let [indirim, yeniFiyat] = indirimHesapla(fiyat, oran);
    document.getElementById("sonuc3").innerHTML =
        "Ürün fiyatı: " + fiyat + " TL<br>İndirim oranı: %" + oran +
        "<br>İndirim miktarı: " + indirim + " TL<br>Ödenecek tutar: " + yeniFiyat + " TL";
}


// 4
const yakitMaliyetiHesapla = (yol, tuketim, litreFiyat) => {
    let litre = (yol / 100) * tuketim;
    let maliyet = litre * litreFiyat;
    return [litre, maliyet];
};


function s4() {
    let yol = Number(document.getElementById("yol").value);
    let tuketim = Number(document.getElementById("tuketim").value);
    let litreFiyat = Number(document.getElementById("yakitFiyat").value);
    let [litre, maliyet] = yakitMaliyetiHesapla(yol, tuketim, litreFiyat);
    document.getElementById("sonuc4").innerHTML =
        "Mesafe: " + yol + " km<br>Tüketim: " + tuketim + " litre / 100 km<br>Yakıt fiyatı: " + litreFiyat +
        " TL<br>Yakıt ihtiyacı: " + litre + " litre<br>Toplam maliyet: " + maliyet + " TL";
}

// 5
const faturaHesapla = (kwh, fiyat) => kwh * fiyat;

function s5() {
    let kwh = Number(document.getElementById("kwh").value);
    let fiyat = Number(document.getElementById("kwhFiyat").value);
    let tutar = faturaHesapla(kwh, fiyat);
    let durum = "";
    if (kwh > 250) {
        durum = "Yüksek elektrik tüketimi!";
    } else {
        durum = "Elektrik tüketiminiz normal.";
    }
    document.getElementById("sonuc5").innerHTML = "Tutar: " + tutar + " TL<br>" + durum;
}

// 6
const kargoHesapla = (sepet) => {
    if (sepet >= 1000) {
        return 0;
    } else if (sepet >= 500) {
        return 50;
    } else {
        return 100;
    }
};

function s6() {
    let sepet = Number(document.getElementById("sepet").value);
    let kargo = kargoHesapla(sepet);
    let toplam = sepet + kargo;
    document.getElementById("sonuc6").innerHTML =
        "Kargo ücreti: " + kargo + " TL<br>Toplam tutar: " + toplam + " TL";
}


// 7
const otoparkUcretiHesapla = (saat) => {
    if (saat <= 2) {
        return 50;
    } else if (saat <= 5) {
        return 100;
    } else if (saat <= 10) {
        return 150;
    } else {
        return 200;
    }
};


function s7() {
    let saat = Number(document.getElementById("saat").value);
    let ucret = otoparkUcretiHesapla(saat);
    document.getElementById("sonuc7").innerHTML = "Ücret: " + ucret + " TL";
}



// 8
const kalanHesapla = (paket, kullanilan) => paket - kullanilan;

const durumHesapla = (paket, kullanilan) => {
    let yuzde = (kullanilan / paket) * 100;
    if (yuzde < 80) {
        return "İnternet kullanımınız normal.";
    } else if (yuzde < 100) {
        return "Paketiniz bitmek üzere.";
    } else {
        return "İnternet paketiniz tükendi.";
    }
};


function s8() {
    let paket = Number(document.getElementById("paket").value);
    let kullanilan = Number(document.getElementById("kullanilan").value);
    let kalan = kalanHesapla(paket, kullanilan);
    let mesaj = durumHesapla(paket, kullanilan);
    document.getElementById("sonuc8").innerHTML = "Kalan: " + kalan + " GB<br>" + mesaj;
}


// 9
const taksiUcretiHesapla = (km) => {
    let ucret = 40 + (km * 25);
    if (ucret < 120) {
        return 120;
    }
    return ucret;
};


function s9() {
    let km = Number(document.getElementById("km").value);
    let ucret = taksiUcretiHesapla(km);
    document.getElementById("sonuc9").innerHTML =
        "Gidilen mesafe: " + km + " km<br>Hesaplanan ücret: " + ucret + " TL";
}


// 10
const bahsisTutariBul = (hesap, oran) => hesap * oran / 100;
const toplamHesapHesapla = (hesap, bahsis) => hesap + bahsis;
const kisiBasiBul = (toplam, kisi) => toplam / kisi;

function s10() {
    let hesap = Number(document.getElementById("hesap").value);
    let oran = Number(document.getElementById("bahsis").value);
    let kisi = Number(document.getElementById("kisi").value);

    if (kisi <= 0) {
        document.getElementById("sonuc10").innerHTML = "Kişi sayısı 0 veya negatif olamaz.";
        return;
    }

    let bahsis = bahsisTutariBul(hesap, oran);
    let toplam = toplamHesapHesapla(hesap, bahsis);
    let kisiBasi = kisiBasiBul(toplam, kisi);

    document.getElementById("sonuc10").innerHTML =
        "Hesap: " + hesap + " TL<br>" +
        "Bahşiş: %" + oran + "<br>" +
        "Kişi sayısı: " + kisi + "<br>" +
        "Bahşiş tutarı: " + bahsis + " TL<br>" +
        "Toplam hesap: " + toplam + " TL<br>" +
        "Kişi başına: " + kisiBasi + " TL";
}