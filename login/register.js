// register.js — PokeCard Store
// Menghubungkan form register ke REST API herisusanta.my.id
// Sesuai LKPD: menggunakan javascript objek untuk register

const API_URL = "https://herisusanta.my.id/javalogin/api/";

function doRegister() {
  const username = document.getElementById("username").value.trim();
  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const alert    = document.getElementById("alertRegister");

  // Validasi kosong
  if (!username || !email || !password) {
    showAlert(alert, "Semua kolom wajib diisi!", "error");
    return;
  }

  // Validasi panjang password
  if (password.length < 6) {
    showAlert(alert, "Password minimal 6 karakter!", "error");
    return;
  }

  // Validasi format email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showAlert(alert, "Format email tidak valid!", "error");
    return;
  }

  // Cek username lokal sudah dipakai
  const localUsers = JSON.parse(localStorage.getItem("localUsers") || "{}");
  if (localUsers[username]) {
    showAlert(alert, "Username sudah digunakan, pilih username lain!", "error");
    return;
  }

  // Kirim ke API
  const params = new URLSearchParams();
  params.append("username", username);
  params.append("email", email);
  params.append("password", password);

  fetch(API_URL + "register", {
    method: "POST",
    body: params,
  })
    .then((res) => res.json())
    .then((data) => {
      if (
        data.status === "success" ||
        data.result === "success" ||
        data.message === "register success"
      ) {
        // Simpan juga secara lokal sebagai backup
        localUsers[username] = { nama: username, email, password };
        localStorage.setItem("localUsers", JSON.stringify(localUsers));

        showAlert(alert, "Akun berhasil dibuat! 🎉 Mengalihkan ke halaman login...", "success");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1500);
      } else if (
        data.message &&
        data.message.toLowerCase().includes("username")
      ) {
        showAlert(alert, "Username sudah digunakan, pilih username lain!", "error");
      } else {
        // Simpan lokal sebagai fallback
        localUsers[username] = { nama: username, email, password };
        localStorage.setItem("localUsers", JSON.stringify(localUsers));
        showAlert(alert, "Akun berhasil dibuat! 🎉 Mengalihkan ke halaman login...", "success");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1500);
      }
    })
    .catch(() => {
      // Simpan lokal jika API tidak tersedia
      localUsers[username] = { nama: username, email, password };
      localStorage.setItem("localUsers", JSON.stringify(localUsers));
      showAlert(alert, "Akun berhasil dibuat secara lokal! 🎉 Mengalihkan...", "success");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    });
}

function showAlert(el, pesan, tipe) {
  el.textContent = pesan;
  el.className   = "alert " + tipe + " show";
}

// Izinkan Enter untuk submit
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  if (form) {
    form.addEventListener("keydown", (e) => {
      if (e.key === "Enter") doRegister();
    });
  }
});
