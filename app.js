
// ======================================
// CONFIGURACIÓN DE LA INVITACIÓN
// ======================================

const CONFIG = {
  whatsapp: "5491100000000",
  couple: "Camila y Mateo",
  date: "2027-05-15T12:00:00"
};

// ======================================
// CUENTA REGRESIVA
// ======================================

const countdown = document.querySelector("[data-countdown]");

if (countdown) {
  const target = new Date(CONFIG.date).getTime();

  const update = () => {
    const diff = Math.max(0, target - Date.now());

    const values = {
      days: Math.floor(diff / 86400000),
      hours: Math.floor(diff / 3600000) % 24,
      minutes: Math.floor(diff / 60000) % 60,
      seconds: Math.floor(diff / 1000) % 60
    };

    Object.entries(values).forEach(([key, value]) => {
      const element = countdown.querySelector(`[data-${key}]`);

      if (element) {
        element.textContent = String(value).padStart(
          key === "days" ? 3 : 2,
          "0"
        );
      }
    });
  };

  update();
  setInterval(update, 1000);
}

// ======================================
// CONFIRMACIÓN POR WHATSAPP
// ======================================

const message = encodeURIComponent(
  `¡Hola! Soy invitado/a de ${CONFIG.couple}. Quiero confirmar mi asistencia a la boda.`
);

document.querySelectorAll("[data-whatsapp]").forEach(link => {
  link.href = `https://wa.me/${CONFIG.whatsapp}?text=${message}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});
