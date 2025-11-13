// nav.js

document.addEventListener('DOMContentLoaded', () => {
    // Tüm sayfalardaki ana navigasyon listesini (ul) seç
    const navUl = document.getElementById('main-nav');
    if (!navUl) return; 

    // Kullanıcı verilerini LocalStorage'dan çek
    const users = JSON.parse(localStorage.getItem('gencUsers')) || [];
    const loggedInUser = users.find(u => u.loggedIn);

    // Son menü elementini (Üyelik / Giriş) bul
    let lastLi = navUl.lastElementChild;
    let lastA;

    // Eğer menüde 6 element yoksa, manuel olarak ekleriz (eski kodun olası hatasına karşı)
    if (navUl.children.length < 6) {
        lastLi = document.createElement('li');
        navUl.appendChild(lastLi);
    }
    
    lastA = lastLi.querySelector('a') || document.createElement('a');
    lastLi.appendChild(lastA);
    
    //---------------------------------------------------------
    // DİNAMİK MENÜ KONTROLÜ
    //---------------------------------------------------------
    if (loggedInUser) {
        // Kullanıcı Giriş Yaptıysa: Profilim / Çıkış Yap
        lastA.href = 'profil.html';
        lastA.textContent = 'Profilim';
        
        // Aktif sayfa kontrolü (Profilim sayfasındaysa vurgula)
        const path = window.location.pathname;
        if (path.includes('profil.html')) {
             lastA.style.backgroundColor = '#ffc107'; 
             lastA.style.color = '#2e3238';
        } else {
             lastA.style.backgroundColor = ''; 
             lastA.style.color = 'white';
        }
        
    } else {
        // Kullanıcı Giriş Yapmadıysa: Üyelik / Giriş
        lastA.href = 'uyelik.html';
        lastA.textContent = 'Üyelik / Giriş';
        
        // Aktif sayfa kontrolü (Üyelik/Giriş sayfasındaysa vurgula)
        const path = window.location.pathname;
        if (path.includes('uyelik.html')) {
             lastA.style.backgroundColor = '#ffc107'; 
             lastA.style.color = '#2e3238';
        } else {
             lastA.style.backgroundColor = ''; 
             lastA.style.color = 'white';
        }
    }
});