# Kervan Barbers — concept barbershop site with online booking

A website for a fictional barbershop, built as a portfolio piece for small-business clients.

- Plain HTML, CSS and JavaScript, no build step. Open index.html in a browser.
- Sections: hero, services with fixed prices, online booking, barbers, gallery, reviews, hours and address.
- Booking flow runs in the browser: service → barber (or "any barber") → day → free time → name and phone → confirmation with a booking code. Busy times are generated demo data; a booking you make blocks its slot and can be cancelled (saved in localStorage). Nothing is sent anywhere.
- Three languages: English, Russian, Azerbaijani (toggle in the header, remembered).
- All illustrations (shop interior, barber portraits, haircut gallery, shop front) are drawn in code as SVG.
- Responsive from 360px phones to wide desktops; dark mode follows the system; motion switches off for reduced-motion users.

Change content in app.js: SERVICES, BARBERS, CUTS, REVIEWS, HOURS, and CUR for the currency sign.
The booking screens can be connected to a real backend (for example the barbershop-booking server) by replacing busy() and confirmBooking().

Font: Archivo from Google Fonts.
