document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. FUNGSI SCROLL REVEAL (Efek modern dan mewah)
    // ----------------------------------------------------

    const revealElements = document.querySelectorAll(
        '.legacy-item, .spotlight-product-card, .spec-table, .variant-card, .product-summary'
    );

    const observerOptions = {
        root: null, // Mengamati dari viewport
        rootMargin: '0px',
        threshold: 0.1 // Ketika 10% elemen terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Tambahkan kelas 'is-visible' untuk animasi CSS
                entry.target.classList.add('is-visible');
                // Hentikan pengamatan setelah muncul sekali
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        // Tambahkan class dasar untuk styling sebelum muncul
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });

    // ----------------------------------------------------
    // 2. GALERI PRODUK INTERAKTIF (Hanya di product-detail.html)
    // ----------------------------------------------------
    
    const mainImage = document.querySelector('.product-main-img');
    const thumbnails = document.querySelectorAll('.thumbnail-images img');

    if (mainImage && thumbnails.length > 0) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                // 1. Ganti gambar utama
                const newImageSrc = thumb.getAttribute('src');
                mainImage.style.opacity = 0; // Fade out
                
                setTimeout(() => {
                    mainImage.setAttribute('src', newImageSrc);
                    mainImage.style.opacity = 1; // Fade in
                }, 200); // Durasi disesuaikan dengan transisi CSS

                // 2. Kelola kelas aktif pada thumbnail
                thumbnails.forEach(t => t.classList.remove('thumb-active'));
                thumb.classList.add('thumb-active');
            });
        });
    }

});

// ----------------------------------------------------
// TIPS: Animasi Fade-In untuk Galeri (Harus ditambahkan di style.css)
// ----------------------------------------------------
// .product-main-img {
//     transition: opacity 0.3s ease-in-out;
// }
document.addEventListener('DOMContentLoaded', () => {
    // ... (Kode SCROLL REVEAL dan GALERI PRODUK yang sudah ada di sini) ...

    // ----------------------------------------------------
    // 3. FUNGSI KIRIM FORM KE WHATSAPP
    // ----------------------------------------------------
    
    const whatsappForm = document.getElementById('whatsappForm');
    const whatsappNumber = '+6281321359641'; // GANTI DENGAN NOMOR WA BISNIS ANDA (dengan kode negara)

    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Mencegah form melakukan submit standar

            // Ambil nilai dari setiap field
            const companyName = document.getElementById('company_name').value;
            const email = document.getElementById('email').value;
            const country = document.getElementById('country').value;
            const productGrade = document.getElementById('product_grade').value;
            const quantity = document.getElementById('quantity').value;
            const message = document.getElementById('message').value;

            // Buat template pesan WhatsApp
            let waMessage = `👑 *INQUIRY IMPOR BARU: GOLDEN CROWN* 👑\n\n`;
            waMessage += `*1. Nama Perusahaan:* ${companyName}\n`;
            waMessage += `*2. Email Korespondensi:* ${email}\n`;
            waMessage += `*3. Negara Tujuan:* ${country}\n`;
            waMessage += `*4. Grade Diminati:* ${productGrade.toUpperCase()}\n`;
            waMessage += `*5. Estimasi Kuantitas (MT):* ${quantity} MT\n\n`;
            waMessage += `*Pesan/Kebutuhan Spesial:* \n${message || '(Tidak ada pesan tambahan)'}`;
            
            // Encode pesan agar aman untuk URL
            const encodedMessage = encodeURIComponent(waMessage);

            // Buat URL WhatsApp
            const waURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            // Arahkan pengguna ke WhatsApp
            window.open(waURL, '_blank');
        });
    }

}); // Penutup DOMContentLoaded