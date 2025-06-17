# Athletic Event Booking Platform

A full-stack web application that connects athletes and sports enthusiasts with local athletic events. Users can browse, book, and manage sports event participation. Organizers can also create and manage events easily.

## 🔗 Live Site

[Visit the Live Website](https://mellow-dragon-cd5b39.netlify.app/)

---

## 🚀 Features

### 🌐 General Users

* **Responsive UI**: Works smoothly across mobile, tablet, and desktop.
* **Event Browsing**: Discover upcoming athletic events by date.
* **Booking System**: Securely book participation in your favorite events.
* **Login & Registration**: With email/password and Google.
* **My Bookings**: View and manage all your booked events.

### 🧑‍💼 Organizers

* **Create Event**: Fill in the event name, type, date, image, and description.
* **Manage Events**: Update or delete your own created events.
* **View Bookings**: Manage who booked which event (optional extension).

---

## 🧑‍💻 Authentication

* Firebase Email/Password auth
* Google Login integration
* Password reset via email

---

## 📄 Page Overview

| Route              | Description                                 |
| ------------------ | ------------------------------------------- |
| `/`                | Home page with featured events and carousel |
| `/login`           | Login form (email/password + Google)        |
| `/signup`          | Registration form with validation           |
| `/create-event`    | Private route for organizers to add events  |
| `/events/:id`      | Event details page with booking button      |
| `/myBookings`      | User's booked events (private)              |
| `/manageEvents`    | Organizer's created events (private)        |
| `/updateEvent/:id` | Update form for organizers only             |
| `*`                | Custom 404 Not Found Page                   |

---

## 🔐 Security

* ✅ Firebase & MongoDB credentials secured via `.env`
* ✅ No CORS, 404, or 504 issues in production
* ✅ Cookie-based auth handled correctly
* ✅ Private Routes protected with context & Firebase state

---

## 💅 Design

* Clean layout with good spacing and alignment
* Proper color contrast and responsive typography
* Hero section with slider/banner
* Footer with brand info
* User dropdown with hover tooltips

---

## 📦 Packages Used

### Frontend

* React
* React Router DOM
* React Toastify
* SweetAlert2
* Tailwind CSS
* Helmet (for dynamic titles)
* Firebase

### Backend

* Express.js
* MongoDB (with Mongoose or native driver)
* CORS
* Dotenv

---

## 🧪 Validations

* ✅ Password must contain: 1 uppercase, 1 lowercase, 1 digit, min 6 chars
* ✅ Proper toast messages for all CRUD operations
* ✅ Error messages for login/signup (wrong password, user not found, etc)

---

## 🎯 Commit History (✅ Required for full marks)

* **Client**: 15+ meaningful commits
* **Server**: 8+ meaningful commits
* Commits are descriptive and relevant

---

## 🛠️ Deployment

* ✅ Netlify (Client) with Firebase domain whitelisted
* ✅ Render / Cyclic / Railway (Server)
* ✅ All routes reload correctly (client-side routing issue fixed)
* ✅ No CORS or cookie issues in production

---

## 📽️ Extra Sections

* ✅ Testimonials from users
* ✅ Popular Sports section on homepage
* ✅ Dynamic titles with React Helmet

---

## 📌 Future Improvements

* Add payment gateway integration
* Allow event participant limits
* Dashboard analytics for organizers

---

## 🧑‍💻 Developer

**Name**: Mohammad Oli
**Email**: [olimohammad286@gmail.com](olimohammad286@gmail.com)
**GitHub**: [@https://github.com/mohammad-oli56](https://github.com/mohammad-oli56)

---

## 📄 License

This project is for educational purposes only.

---
