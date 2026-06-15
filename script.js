// PRELOADER dengan animasi loading bar
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('mainContent');
    if (preloader) preloader.classList.add('hide');
    if (mainContent) mainContent.classList.add('visible');
    setTimeout(() => {
      if (preloader) preloader.style.display = 'none';
    }, 600);
  }, 2000);
});

// ========== ALERT CUSTOM UNTUK PAYMENT ==========

// Fungsi showToast untuk notifikasi sederhana
function showToast(message, type = 'success') {
    // Hapus toast lama jika ada
    const existingToast = document.querySelector('.custom-toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Buat elemen toast
    const toast = document.createElement('div');
    toast.className = `custom-toast ${type}`;
    
    // Icon berdasarkan tipe
    let icon = '✅';
    if (type === 'success') icon = '✅';
    if (type === 'copy') icon = '📋';
    if (type === 'wa') icon = '📱';
    
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${icon}</span>
            <span class="toast-message">${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Animasi muncul
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Hilangkan setelah 2 detik
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 2000);
}

// ========== COPY REKENING (dengan alert) ==========
document.querySelectorAll('.copy-btn[data-account]').forEach(btn => {
    btn.addEventListener('click', async function() {
        const accountId = this.getAttribute('data-account');
        const accountElement = document.getElementById(accountId);
        
        // Ambil nama bank dari card
        const card = this.closest('.payment-card');
        const bankName = card ? card.querySelector('h3')?.innerText : 'Rekening';
        
        if (accountElement) {
            const textToCopy = accountElement.innerText.trim();
            try {
                await navigator.clipboard.writeText(textToCopy);
                showToast(`✨ ${bankName}: ${textToCopy} berhasil disalin! ✨`, 'copy');
            } catch(err) {
                // Fallback untuk browser lama
                const textarea = document.createElement('textarea');
                textarea.value = textToCopy;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showToast(`✨ ${bankName}: ${textToCopy} berhasil disalin! ✨`, 'copy');
            }
        } else {
            showToast('❌ Gagal menyalin nomor', 'error');
        }
    });
});

// ========== COPY WA ==========
const copyWaBtn = document.getElementById('copyWaBtn');
if (copyWaBtn) {
    copyWaBtn.addEventListener('click', async () => {
        const waSpan = document.querySelector('.wa-number');
        if (waSpan) {
            const waNumberRaw = waSpan.innerText.replace(/\D/g, '');
            const waDisplay = waSpan.innerText;
            try {
                await navigator.clipboard.writeText(waNumberRaw);
                showToast(`📱 Nomor WhatsApp ${waDisplay} berhasil disalin! 📱`, 'wa');
            } catch(err) {
                const textarea = document.createElement('textarea');
                textarea.value = waNumberRaw;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showToast(`📱 Nomor WhatsApp ${waDisplay} berhasil disalin! 📱`, 'wa');
            }
        }
    });
}

// ========== MOBILE MENU TOGGLE ==========
const toggleBtn = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const overlay = document.getElementById('navOverlay');

function closeMenu() {
    if (navLinks) navLinks.classList.remove('active');
    if (toggleBtn) toggleBtn.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
}

function openMenu() {
    if (navLinks) navLinks.classList.add('active');
    if (toggleBtn) toggleBtn.classList.add('active');
    if (overlay) overlay.classList.add('active');
}

if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navLinks && navLinks.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });
}

if (overlay) {
    overlay.addEventListener('click', closeMenu);
}

// klik link menu -> tutup otomatis
const allLinks = document.querySelectorAll('.nav-links a');
allLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            closeMenu();
        }
    });
});

// saat resize window
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            if (toggleBtn) toggleBtn.classList.remove('active');
        }
        if (overlay && overlay.classList.contains('active')) {
            overlay.classList.remove('active');
        }
    }
});

// ========== FORM PROJECT BRIEF -> WHATSAPP ==========
const briefForm = document.getElementById('projectBriefForm');
if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('briefName');
        const type = document.getElementById('briefType');
        const deadline = document.getElementById('briefDeadline');
        const desc = document.getElementById('briefDesc');
        
        const nameValue = name ? name.value : '';
        const typeValue = type ? type.value : '';
        const deadlineValue = deadline ? deadline.value : '';
        const descValue = desc ? desc.value : '';
        
        const message = `Halo JokiLabs,%0A*ORDER BARU*%0ANama: ${nameValue}%0AJenis Tugas: ${typeValue}%0ADeadline: ${deadlineValue}%0ADetail: ${descValue}`;
        window.open(`https://wa.me/6285721019517?text=${message}`, '_blank');
    });
}

// ========== STATUS CHECKER DEMO ==========
const checkBtn = document.getElementById('checkStatusBtn');
const orderInput = document.getElementById('orderId');
const resultDiv = document.getElementById('statusResult');

if (checkBtn) {
    checkBtn.addEventListener('click', () => {
        const order = orderInput ? orderInput.value.trim() : '';
        if (resultDiv) {
            if (order === 'JL-001') {
                resultDiv.innerHTML = '✅ Status: SELESAI. File siap dikirim.';
                resultDiv.classList.remove('hidden');
                resultDiv.style.background = '#d4edda';
            } else if (order === 'JL-002') {
                resultDiv.innerHTML = '⏳ Status: PROSES. Sedang dikerjakan di laboratorium.';
                resultDiv.classList.remove('hidden');
                resultDiv.style.background = '#fff3cd';
            } else if (order !== '') {
                resultDiv.innerHTML = '❌ Order tidak ditemukan. Contoh: JL-001 atau JL-002';
                resultDiv.classList.remove('hidden');
                resultDiv.style.background = '#f8d7da';
            } else {
                resultDiv.classList.add('hidden');
            }
        }
    });
}

// ========== FAQ ACCORDION ==========
const faqButtons = document.querySelectorAll('.faq-question');
faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const answer = btn.nextElementSibling;
        if (answer) {
            answer.classList.toggle('show');
            const icon = btn.querySelector('i');
            if (icon) {
                icon.style.transform = answer.classList.contains('show') ? 'rotate(180deg)' : 'rotate(0)';
                icon.style.transition = 'transform 0.3s';
            }
        }
    });
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('.nav-links a, .btn-outline[href="#services"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
            if (navLinks && navLinks.classList.contains('active')) {
                closeMenu();
            }
        }
    });
});

// ========== TUTUP MOBILE MENU SAAT KLIK DI LUAR ==========
document.addEventListener('click', (e) => {
    if (navLinks && navLinks.classList.contains('active')) {
        if (toggleBtn && !navLinks.contains(e.target) && !toggleBtn.contains(e.target)) {
            closeMenu();
        }
    }
});