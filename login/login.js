// login.js — PokeCard Store
// Menghubungkan form login ke REST API herisusanta.my.id
// Sesuai LKPD: menggunakan javascript objek untuk login

const API_URL = "https://herisusanta.my.id/javalogin/api/";

function doLogin() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const alert    = document.getElementById("alertLogin");

  // Validasi kosong
  if (!username || !password) {
    showAlert(alert, "Username dan password wajib diisi!", "error");
    return;
  }

  // Kirim ke API
  const params = new URLSearchParams();
  params.append("username", username);
  params.append("password", password);

  fetch(API_URL + "login", {
    method: "POST",
    body: params,
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.status === "success" || data.result === "success" || data.token) {
        // Simpan session ke localStorage
        const sessionData = {
          username: username,
          nama: data.nama || data.name || username,
          token: data.token || "",
        };
        localStorage.setItem("userSession", JSON.stringify(sessionData));

        showAlert(alert, "Login berhasil! Mengalihkan...", "success");
        setTimeout(() => {
          window.location.href = "../index.html";
        }, 1000);
      } else {
        // Fallback: cek akun lokal jika API gagal
        const localUsers = JSON.parse(localStorage.getItem("localUsers") || "{}");
        if (localUsers[username] && localUsers[username].password === password) {
          const sessionData = {
            username: username,
            nama: localUsers[username].nama || username,
          };
          localStorage.setItem("userSession", JSON.stringify(sessionData));
          showAlert(alert, "Login berhasil! Mengalihkan...", "success");
          setTimeout(() => {
            window.location.href = "../index.html";
          }, 1000);
        } else {
          showAlert(alert, data.message || "Username atau password salah!", "error");
        }
      }
    })
    .catch(() => {
      // Jika API tidak bisa diakses, cek akun lokal
      const localUsers = JSON.parse(localStorage.getItem("localUsers") || "{}");
      if (localUsers[username] && localUsers[username].password === password) {
        const sessionData = {
          username: username,
          nama: localUsers[username].nama || username,
        };
        localStorage.setItem("userSession", JSON.stringify(sessionData));
        showAlert(alert, "Login berhasil! Mengalihkan...", "success");
        setTimeout(() => {
          window.location.href = "../index.html";
        }, 1000);
      } else {
        showAlert(
          alert,
          "Tidak dapat terhubung ke server. Coba lagi.",
          "error"
        );
      }
    });
}

function showAlert(el, pesan, tipe) {
  el.textContent = pesan;
  el.className   = "alert " + tipe + " show";
}

// Izinkan Enter untuk submit
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("keydown", (e) => {
      if (e.key === "Enter") doLogin();
    });
  }
});
