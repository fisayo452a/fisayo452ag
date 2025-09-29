// Initialize Firebase (using your new project)
const firebaseConfig = {
  apiKey: "AIzaSyCY2HH1mMwXjfEJ992b6Z0jEwx9GvnYODI",
  authDomain: "form-application-f737a.firebaseapp.com",
  projectId: "form-application-f737a",
  storageBucket: "form-application-f737a.appspot.com",
  messagingSenderId: "909499891342",
  appId: "1:909499891342:web:aa13e887e043635202d3df",
  measurementId: "G-CTPJ6538R1"
};

// Initialize Firebase (Firestore + Storage)
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const storage = firebase.storage();

// Initialize EmailJS
emailjs.init("Pfj-Yi98xPz9smuPM"); // Your EmailJS API key

// Form submission
document.getElementById("applicationForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const fullname = document.getElementById("fullname").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const income = document.getElementById("income").value;
  const employment = document.getElementById("employment").value;
  const note = document.getElementById("note").value;
  const paymentMethod = document.getElementById("paymentMethod").value;
  const idFrontFile = document.getElementById("idFront")?.files[0];
  const idBackFile = document.getElementById("idBack")?.files[0];

  try {
    let idFrontURL = "";
    let idBackURL = "";

    // Upload ID images if provided
    if (idFrontFile && idBackFile) {
      const frontRef = storage.ref(`ids/${fullname}_front_${Date.now()}`);
      const backRef = storage.ref(`ids/${fullname}_back_${Date.now()}`);

      await frontRef.put(idFrontFile);
      await backRef.put(idBackFile);

      idFrontURL = await frontRef.getDownloadURL();
      idBackURL = await backRef.getDownloadURL();
    }

    // Save to Firestore
    await db.collection("applications").add({
      fullname,
      email,
      phone,
      income,
      employment,
      note,
      paymentMethod,
      idFrontURL,
      idBackURL,
      timestamp: new Date()
    });

    // Send notification email via EmailJS
    await emailjs.send("service_vtqsz2k", "template_bkcd2qc", {
      to_email: "rentalapplication452@gmail.com",
      from_name: fullname,
      from_email: email,
      phone,
      income,
      employment,
      note,
      payment_method: paymentMethod,
      id_front_url: idFrontURL,
      id_back_url: idBackURL
    });

    // Show confirmation modal
    document.getElementById("paymentModal").style.display = "flex";
    document.getElementById("applicationForm").reset();

  } catch (error) {
    console.error("Error submitting application:", error);
    alert("Something went wrong. Please try again.");
  }
});

// Close modal handlers
document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("paymentModal").style.display = "none";
});
document.querySelector(".close").addEventListener("click", () => {
  document.getElementById("paymentModal").style.display = "none";
});