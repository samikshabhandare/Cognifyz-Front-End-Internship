
function changeColor() {
    document.body.style.backgroundColor = "lightblue";
}

function getData() {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(response => response.json())
        .then(data => {
            document.getElementById("apiData").innerHTML =
                "<h3>" + data.title + "</h3>" +
                "<p>" + data.body + "</p>";
        })
        .catch(error => {
            document.getElementById("apiData").innerHTML =
                "Error loading data";
        });
}

document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    if (name === "" || email === "" || password === "") {
        message.innerHTML = "Please fill all fields";
        message.style.color = "red";
    }
    else if (password.length < 6) {
        message.innerHTML = "Password must be at least 6 characters";
        message.style.color = "red";
    }
    else {
        message.innerHTML = "Form submitted successfully!";
        message.style.color = "green";
    }
});
