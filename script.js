const button = document.querySelector(".button");
button.addEventListener("click", () => {
  setTimeout(() => {
    Promise.resolve("Микрозадача из макрозадачи 1").then((res) =>
      console.log(res)
    );
    button.style.background = "green";
  }, 0);

  setTimeout(() => {
    const task = new Promise((resolve, rejected) => {
      resolve();
    });

    task
      .then(() => console.log("Микрозадача 1 из макрозадачи 2"))
      .then(() => console.log("Микрозадача 2 из макрозадачи 2"));
  }, 0);

  setTimeout(() => {
    Promise.resolve("Микрозадача из макрозадачи 3").then((res) =>
      console.log(res)
    );
    button.innerText = "Отправлено!";
  }, 0);
});
