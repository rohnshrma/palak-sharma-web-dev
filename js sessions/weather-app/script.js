function sendRequest(city) {
  const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=3ed1a8944ae36bde087adc8f67d0f04a&units=metric`;

  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();

    request.addEventListener("readystatechange", () => {
      if (request.readyState === 4 && request.status === 200) {
        resolve(JSON.parse(request.responseText));
      }
      if (request.readyState === 4 && request.status !== 200) {
        reject("Failed to fetch weather of ", city);
      }
    });

    request.open("GET", URL);
    request.send();
  });
}

async function handleRequest(city) {
  try {
    const data = await sendRequest(city);
    console.log(data);
    console.log(`Weather of "${data.name}"`);
    console.log("Temp => ", data.main.temp);
    console.log("Feels like => ", data.main.feels_like);
    console.log("Description => ", data.weather[0].description);
  } catch (err) {
    console.log(err);
  }
}

handleRequest("gurugram");
