function openForm() {
  event.preventDefault();
  document.getElementById("myForm").style.display = "block";
}

function closeForm() {
  document.getElementById("myForm").style.display = "none";
}

function Continue(event) {
  event.preventDefault();
  var phoneNumber = document.getElementById("phonenumber").value;

  if (phoneNumber.length !== 0) {
      // Send phone number to the backend using fetch API
      fetch('/store-phone', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },//LOGIN PAGE ENDING WITHH THE DATA
          body: JSON.stringify({
              phone_number: phoneNumber
          })
      })
      .then(response => response.json())
      .then(data => {
          if (data.success) {
              // On success, show OTP form
              document.getElementById("otpform").style.display = "BLOCKx";
              document.getElementById("myForm").style.display = "none";
              document.getElementById("number").innerText = "We have sent you a 4 digit OTP on " + phoneNumber + " edit";
          } else {
              alert('Error saving phone number');
          }
      })
      .catch(error => {
          console.error('Error:', error);
          alert('Phone Number saved');
      });
  }
}

function Ac(event) {
  event.preventDefault();
  var Account = document.getElementById("Account").innerText = "Adarsh";
  document.getElementById("otpform").style.display = "none";
  console.log(Account);
}
