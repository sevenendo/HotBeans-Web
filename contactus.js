function ValidateContactForm() {
    var returnValue;
    var flag1, flag2, flag3, flag4, flag5;

    // 1. Check First Name
    if (document.forms["ContactForm"]["fname"].value == "") {
        document.getElementById("cFnameError").innerHTML = "Please Enter your First Name";
        flag1 = false;
    } else {
        document.getElementById("cFnameError").innerHTML = "";
        flag1 = true;
    }

    // 2. Check Last Name
    if (document.forms["ContactForm"]["lname"].value == "") {
        document.getElementById("cLnameError").innerHTML = "Please Enter your Last Name";
        flag2 = false;
    } else {
        document.getElementById("cLnameError").innerHTML = "";
        flag2 = true;
    }

    // 3. Check Email (Empty check AND format check)
    var emailValue = document.forms["ContactForm"]["email"].value;
    // Simple regex for email validation
    var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

    if (emailValue == "") {
        document.getElementById("cEmailError").innerHTML = "Please Enter your Email";
        flag3 = false;
    } else if (!emailPattern.test(emailValue)) {
        document.getElementById("cEmailError").innerHTML = "Please Enter a valid Email Address";
        flag3 = false;
    } else {
        document.getElementById("cEmailError").innerHTML = "";
        flag3 = true;
    }

    // 4. Check Subject
    if (document.forms["ContactForm"]["subject"].value == "") {
        document.getElementById("cSubjectError").innerHTML = "Please Enter a Subject";
        flag4 = false;
    } else {
        document.getElementById("cSubjectError").innerHTML = "";
        flag4 = true;
    }

    // 5. Check Message
    if (document.forms["ContactForm"]["message"].value == "") {
        document.getElementById("cMessageError").innerHTML = "Please Enter a Message";
        flag5 = false;
    } else {
        document.getElementById("cMessageError").innerHTML = "";
        flag5 = true;
    }

    // Final Check
    if (flag1 && flag2 && flag3 && flag4 && flag5) {
        returnValue = true;
        // The form action (thankyou.html) will handle the redirection, 
        // or you can force it here like your previous code:
        // window.location.href = "thankyou.html";
    } else {
        returnValue = false;
    }

    return returnValue;
}