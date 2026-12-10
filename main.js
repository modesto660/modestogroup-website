// ---------------------------------------------------------------
// Site settings – edit these two values, nothing else needs to change.
// ---------------------------------------------------------------
const CONFIG = {
  // Your Microsoft Bookings page URL (see README.md, "Set up Microsoft Bookings").
  // Example: "https://outlook.office.com/book/ModestoGroup@modestogroup.com/"
  bookingsUrl: "",

  // Public contact email shown in the footer and booking section.
  email: "mmf@modestogroup.dk",
};
// ---------------------------------------------------------------

(function () {
  // Booking widget
  const widget = document.querySelector("[data-bookings]");
  if (widget && CONFIG.bookingsUrl) {
    widget.innerHTML = "";
    const frame = document.createElement("iframe");
    frame.src = CONFIG.bookingsUrl;
    frame.title = "Book a meeting with Modesto Group";
    frame.loading = "lazy";
    widget.appendChild(frame);

    const open = document.createElement("p");
    open.className = "book-open";
    open.innerHTML = 'Calendar not loading? <a target="_blank" rel="noopener">Open the booking page in a new tab</a>.';
    open.querySelector("a").href = CONFIG.bookingsUrl;
    widget.appendChild(open);
  }

  // Email
  if (CONFIG.email) {
    document.querySelectorAll("[data-email]").forEach((a) => {
      a.href = "mailto:" + CONFIG.email;
      a.textContent = CONFIG.email;
    });
    document.querySelectorAll("[data-email-wrap]").forEach((el) => (el.hidden = false));
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
