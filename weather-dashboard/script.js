async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const resultDiv = document.getElementById("result");
  
    if (!city) return;
  
    resultDiv.innerHTML = "Carregando...";
  
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=ed7bdded36ae933acba3acd0d8624f77&units=metric&lang=pt_br`
      );
  
      if (!response.ok) {
        throw new Error("Cidade não encontrada");
      }
  
      const data = await response.json();
  
      resultDiv.innerHTML = `
        <p><strong>Cidade:</strong> ${data.name}</p>
        <p><strong>Temperatura:</strong> ${data.main.temp}°C</p>
        <p><strong>Clima:</strong> ${data.weather[0].description}</p>
      `;
    } catch (error) {
      resultDiv.innerHTML = `<p>${error.message}</p>`;
    }
  }
  