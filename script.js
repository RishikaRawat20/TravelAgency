const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");
 
enquiryForm.addEventListener("submit", function (event) {
  event.preventDefault();
 
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
 
  if (!name || !email || !message) {
    formMessage.textContent = "Please complete all fields.";
    return;
  }
 
  // This front-end demo does not send or save the enquiry.
  formMessage.textContent =
    "Thank you, " + name + "! Your enquiry has been checked in this demo.";
  enquiryForm.reset();
});