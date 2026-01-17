//!FORM GÖNDERME İŞLEMİ(iletisim.html için)
//* LocalStorage'a kaydetme

    document.getElementById('iletisimformu')?.addEventListener('submit', function(e){
    e.preventDefault(); //todo: sayfanın yenilenmesini engelle

    //todo: form verilerini al
    const yeniMesaj={
        id: Date.now(),
        ad: document.getElementById('ad').value,
        email: document.getElementById('email').value,
        tel: document.getElementById('tel').value,
        mesaj: document.getElementById('mesaj').value,
        tarih: new Date().toLocaleString()
    };

    //todo: mevcut verileri çek veya boş dizi oluştur
    let mesajlar= JSON.parse(localStorage.getItem('siteMesajlari')) ||[];

    //todo: yeni mesajı diziye ekle
    mesajlar.push(yeniMesaj);

    //todo güncel diziyi tekrar LocalStorage'a kaydet
    localStorage.setItem('siteMesajlari', JSON.stringify(mesajlar));

    alert('Mesajınız başarıyla kaydedildi! (Mesajlar sayfasından kontrol edebilirsiniz! )')
    this.reset(); //todo formu temizle
});

//! VERİLERİ LİSTELEME İŞLEMİ(mesaj.html için)
//* Kayıtlı verileri gösterme

function verileriGetir(){
const tabloGovde= document.getElementById('veriListesi');

//todo: eğer bu sayfada tablo yoksa fonksiyonu durdur.

if(!tabloGovde) return;

//todo: verileri çek 
const mesajlar= JSON.parse(localStorage.getItem('siteMesajlari'))||[];

//todo tabloyu temizle ve doldur.
tabloGovde.innerHTML = mesajlar.map(m => `
    <tr>
        <td>${m.ad}</td>
        <td>${m.email}</td>
        <td>${m.tel}</td>
        <td>${m.mesaj}</td>
        <td>${m.tarih}</td>
    </tr>
    `).join('');
}

//todo sayfa yüklendiğinde listeleme fonksiyonunu çalıştır
document.addEventListener('DOMContentLoaded', verileriGetir)