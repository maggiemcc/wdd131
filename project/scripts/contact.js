const form = document.querySelector('form');
const usersName = document.querySelector("#usersname");

form.addEventListener('submit', (event) => {
  localStorage.setItem('usersName', usersName.value);
});

