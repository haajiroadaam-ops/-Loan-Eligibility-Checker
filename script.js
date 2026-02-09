const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const salaryInput = document.getElementById("salary");
const loanInput = document.getElementById("loanAmount");
const message = document.getElementById("message");
const result = document.getElementById("result");
const historyList = document.getElementById("historyList");
const checkBtn = document.getElementById("checkBtn");

/* ARRAY TO STORE APPLICATIONS */
let applications = [];

checkBtn.addEventListener("click", checkEligibility);

function checkEligibility() {
    message.textContent = "";
    result.innerHTML = "";

    const name = nameInput.value.trim();
    const age = Number(ageInput.value);
    const salary = Number(salaryInput.value);
    const loan = Number(loanInput.value);

    // VALIDATION
    if (name.length < 3) {
        message.textContent = "Name must be at least 3 characters.";
        return;
    }

    if (age < 18) {
        message.textContent = "Applicant must be at least 18 years old.";
        return;
    }

    if (salary <= 0 || loan <= 0) {
        message.textContent = "Enter valid salary and loan amount.";
        return;
    }

    // LOGIC
    const maxLoan = salary * 10;
    const status = loan <= maxLoan ? "Eligible" : "Not Eligible";

    // STORE IN ARRAY (OBJECT)
    applications.push({
        name: name,
        salary: salary,
        loan: loan,
        status: status
    });

    // DISPLAY RESULT
    result.innerHTML = `
        <h3>Loan Eligibility Result</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Salary:</strong> $${salary}</p>
        <p><strong>Requested Loan:</strong> $${loan}</p>
        <p><strong>Max Allowed Loan:</strong> $${maxLoan}</p>
        <p><strong>Status:</strong> ${status}</p>
    `;

    displayHistory();

    // RESET
    nameInput.value = "";
    ageInput.value = "";
    salaryInput.value = "";
    loanInput.value = "";
}

function displayHistory() {
    historyList.innerHTML = "";

    applications.forEach(app => {
        const li = document.createElement("li");
        li.textContent = `${app.name} - ${app.status} ($${app.loan})`;
        historyList.appendChild(li);
    });
}
