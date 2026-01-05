
import './styles.css';
import emailjs from 'emailjs-com';

/* ===============================
   INIT EMAILJS (ONCE, AT TOP)
   =============================== */
emailjs.init('drb6kIuf83ypw-Hj6'); // ✅ your real public key

/* ===============================
   LOCATION FUNCTION
   =============================== */
function getUserLocation() {
  if (!navigator.geolocation) {
    console.log('Geolocation not supported');
    notifyAdminOnVisit('Geolocation not supported by browser');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      console.log('Latitude:', lat);
      console.log('Longitude:', lon);

      notifyAdminOnVisit(
        `User granted location permission. Latitude: ${lat}, Longitude: ${lon}`
      );
    },
    (error) => {
      console.error('Location error:', error.message);
      notifyAdminOnVisit('User denied location permission');
    }
  );
}

/* ===============================
   EMAIL FUNCTION (MATCHES TEMPLATE)
   Template expects:
   {{email}}, {{name}}, {{title}}
   =============================== */
function notifyAdminOnVisit(message) {
  emailjs
    .send(
      'service_959u64k',          // ✅ your service ID
      'template_ooyzsvj',           // ❗ replace with your REAL template ID
      {
        email: 'test.temp.user.2025@gmail.com', // maps to {{email}}
        name: 'School Portal System',            // maps to {{name}}
        title: message                           // maps to {{title}}
      }
    )
    .then(() => {
      console.log('Admin notified successfully');
    })
    .catch((err) => {
      console.error('EmailJS failed:', err);
    });
}

/* ===============================
   BUTTON-DRIVEN ONLY
   =============================== */
document
  .getElementById('allowLocationBtn')
  ?.addEventListener('click', getUserLocation);
