const storedUserName = document.querySelector("#user-name");

function displayUserName() {

    const userName = localStorage.getItem('usersName');
    storedUserName.textContent = `${userName},`;
}

displayUserName();