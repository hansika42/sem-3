const form = document.getElementById("requestForm");
const requestsList = document.getElementById("requestsList");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const studentName = document.getElementById("studentName").value;
    const email = document.getElementById("email").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;
    const priority = document.getElementById("priority").value;

    const request = document.createElement("div");

    request.classList.add("request");

    request.innerHTML = `
        <h3>${category} - ${priority}</h3>
        <p><strong>Student:</strong> ${studentName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Problem:</strong> ${description}</p>
    `;

    requestsList.appendChild(request);

    form.reset();
});
