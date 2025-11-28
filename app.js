
    const btn = document.querySelector(".register button");

    btn.addEventListener("click", function(e) {
        e.preventDefault();

    let firstName = document.querySelector(".inputs input:nth-child(1)").value;
    let lastName = document.querySelector(".inputs input:nth-child(2)").value;

    let day = document.querySelector(".dateOfBirthBox select:nth-child(1)").value;
    let month = document.querySelector(".dateOfBirthBox select:nth-child(2)").value;
    let year = document.querySelector(".dateOfBirthBox select:nth-child(3)").value;

    let gender = document.querySelector("input[name='gender']:checked")?.value;

    let email = document.querySelector(".emailPass input:nth-child(1)").value;
    let password = document.querySelector(".emailPass input:nth-child(2)").value;

    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Date of Birth:", `${day}-${month}-${year}`);
    console.log("Gender:", gender);
    console.log("Email or Phone:", email);
    console.log("Password:", password);
});

