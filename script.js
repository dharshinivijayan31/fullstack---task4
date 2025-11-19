const form = document.getElementById("applicationForm");
const formContainer = document.getElementById("formContainer");
const successContainer = document.getElementById("successContainer");
const successMessage = document.getElementById("successMessage");

const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const college = document.getElementById("college");
const cgpa = document.getElementById("cgpa");
const gradYear = document.getElementById("gradYear");
const degree = document.getElementById("degree");
const branch = document.getElementById("branch");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const fullnameError = document.getElementById("fullnameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const collegeError = document.getElementById("collegeError");
const cgpaError = document.getElementById("cgpaError");
const gradYearError = document.getElementById("gradYearError");
const branchError = document.getElementById("branchError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const passwordPopup = document.getElementById("passwordPopup");

// Graduation years 2021-2028
for(let y=2021; y<=2028; y++){
    let option = document.createElement("option");
    option.value = y;
    option.text = y;
    gradYear.add(option);
}

// Branch options
const branches = {
    BE: ["Computer Science", "Mechanical Engineering", "Electronics", "Civil Engineering", "Prompt Engineering"],
    ME: ["Computer Science", "Mechanical Engineering", "Electronics", "Civil Engineering"]
};

degree.addEventListener("change", () => {
    branch.innerHTML = '<option value="">--Select Branch--</option>';
    if(degree.value && branches[degree.value]){
        branches[degree.value].forEach(b => {
            const option = document.createElement("option");
            option.value = b;
            option.text = b;
            branch.add(option);
        });
    }
});

// Password validation
function validatePassword(pass){
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(pass);
}

// Password popup live
password.addEventListener("input", ()=>{
    if(password.value.length>0 && !validatePassword(password.value)){
        passwordPopup.style.display="block";
    } else {
        passwordPopup.style.display="none";
        passwordError.textContent="";
    }
});

// Confirm password live below field
confirmPassword.addEventListener("input", ()=>{
    if(confirmPassword.value !== password.value){
        confirmPasswordError.textContent = "Passwords do not match!";
        confirmPasswordError.style.color = "red";
    } else {
        confirmPasswordError.textContent = "";
    }
});

// Form submit
form.addEventListener("submit", (e)=>{
    e.preventDefault();

    fullnameError.textContent="";
    emailError.textContent="";
    phoneError.textContent="";
    collegeError.textContent="";
    cgpaError.textContent="";
    gradYearError.textContent="";
    branchError.textContent="";
    passwordError.textContent="";
    confirmPasswordError.textContent="";
    successMessage.textContent="";

    let valid = true;

    if(fullname.value.length<3){fullnameError.textContent="Name must be at least 3 characters."; valid=false;}
    if(!email.value.includes("@")){emailError.textContent="Enter a valid email."; valid=false;}
    if(phone.value.length<10 || !/^\d+$/.test(phone.value)){phoneError.textContent="Enter a valid 10-digit phone number."; valid=false;}
    if(college.value.length<3){collegeError.textContent="Enter valid college name."; valid=false;}
    if(cgpa.value<0 || cgpa.value>10){cgpaError.textContent="CGPA must be between 0 and 10."; valid=false;}
    if(!gradYear.value){gradYearError.textContent="Select graduation year."; valid=false;}
    if(!degree.value){branchError.textContent="Select degree."; valid=false;}
    if(!branch.value){branchError.textContent="Select branch."; valid=false;}
    if(!validatePassword(password.value)){passwordError.textContent="Password does not meet requirements."; valid=false;}
    if(password.value!==confirmPassword.value){confirmPasswordError.textContent="Passwords do not match."; valid=false;}

    if(valid){
        // Hide form, show success section
        formContainer.style.display = "none";
        successContainer.style.display = "block";
        successMessage.textContent = `Welcome, ${fullname.value}! Your application has been submitted.`;
    }
});
