document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !phone || !message) {
      alert("Vui lòng điền đầy đủ thông tin để chúng tôi hỗ trợ bạn tốt hơn.");
      return;
    }

    alert(`Cảm ơn ${name}! Yêu cầu của bạn đã được gửi.`);
    form.reset();
  });
});
