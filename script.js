/*SELCET FORM ELEMENTS*/
const registrationForm = document.getElementById("registrationForm");

const firstname = document.getElementById("firstname");
const surname = document.getElementById("surname");
const idnumber = document.getElementById("idnumber");
const dob = document.getElementById("dob");
const phone = document.getElementById("phone");
const email = document.getElementById("email");

const username = document.getElementById("username");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassowrd")

const terms =document.getElementById("terms");

const successMessage = document.getElementById("succcessMessage");

/*FUNCTION TO DISPLAY ERROR MESSAGES*/

function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;

    input.classList.add("invalid");
}

/*FUNCTION TO CLEAR ERROR MESSAGES */
function clearError(input, errorId) {
    document.getElementById(errorId).textContent = "";
    input.classList.remove("invalid");
}

4 /*FUNCTION TO CHECK WHETHER A FIELD IS EMPTY*/
function checkEmpty(input, errorId, fieldName){
    if (input.value.trim()=== ""){
        showError(input, errorId. fieldName + "is required.");

        return false;
    }

    clearError(input, errorId);

    return true;
}


/*function checkdata() {
    let username = document.getElementById("name");
    let email_address = document.getElementById("email");

    // Get error message elements
    let nameError = document.getElementById("usernameError");
    let mailError = document.getElementById("emailError");

    // Reset error messages
    nameError.innerHTML = "";
    mailError.innerHTML = "";

    //Assume form is valid until on submitting when errors are checked
    let status = true;

    // Validates name
    if (username.value == ""){
        nameError.innerHTML = "Name cannot be empty";
        status = false;
    } 

    // Validates email address
    if (email_address.value == ""){
        mailError.innerHTML = "Email cannot be empty";
        status = false;
    } 
    return status;
};*/


