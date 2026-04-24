// 1. Animasi Navbar saat Scroll
// Fungsi ini akan menambahkan class 'scrolled' pada header ketika user scroll ke bawah
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 2. Animasi Fade-In saat Scroll (Intersection Observer)
// Fungsi ini mendeteksi elemen yang masuk ke layar dan memberinya animasi muncul
const observerOptions = {
    threshold: 0.1, // Elemen akan muncul jika 10% bagiannya terlihat di layar
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Jika ingin animasi hanya sekali, hapus baris di bawah ini jika perlu
            // observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

// Mengaktifkan observer pada semua elemen yang memiliki class .fade-in
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// 3. Smooth Scroll untuk Link Navigasi
// Membuat scroll menjadi halus saat mengklik menu
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});