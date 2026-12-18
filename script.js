let form = document.getElementById("form");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  let age = document.getElementById("age").value;
  let name = document.getElementById("name").value;

  if (age === "" || name.trim() === "") {
    alert("Please enter valid details.");
    return;
  }

  let promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Number(age) > 18) {
        resolve(name);
      } else {
        reject(name);
      }
    }, 4000);
  });

  promise
    .then((name) => {
      alert(`Welcome, ${name}. You can vote.`);
    })
    .catch((name) => {
      alert(`Oh sorry ${name}. You aren't old enough.`);
    });
});
