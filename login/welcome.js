// welcome.js — PokeCard Store
// Menampilkan nama user setelah login berhasil
// File ini di-include di index.html utama (opsional, fungsi sudah ada di index.html)

function cekSession() {
  const session = localStorage.getItem("userSession");
  if (session) {
    try {
      const data = JSON.parse(session);
      const nama = data.nama || data.username || "User";

      // Tampilkan nama user, sembunyikan tombol login/register
      const authBtns = document.getElementById("authBtns");
      const userInfo = document.getElementById("userInfo");
      const userChip = document.getElementById("userChip");

      if (authBtns) authBtns.style.display = "none";
      if (userInfo) userInfo.classList.add("show");
      if (userChip) userChip.textContent = "👤 " + nama;

      // Tampilkan pesan selamat datang jika baru login
      if (sessionStorage.getItem("baruLogin")) {
        sessionStorage.removeItem("baruLogin");
        const toast = document.getElementById("toast");
        if (toast) {
          toast.textContent = "⚡ Selamat datang, " + nama + "!";
          toast.classList.add("show");
          setTimeout(() => toast.classList.remove("show"), 3000);
        }
      }
    } catch (e) {
      console.error("Session error:", e);
    }
  }
}

// Jalankan saat halaman siap
document.addEventListener("DOMContentLoaded", cekSession);
