const apiKey = "d261605f843f121286ee14649916918f"; // Troque pela sua chave OpenWeatherMap

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorEl = document.getElementById('error');
const weatherEl = document.getElementById('weather');
const cityImageEl = document.getElementById('cityImage');
const iconEl = document.getElementById('icon');

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (!city) {
    showError('Digite uma cidade.');
    return;
  }
  fetchWeather(city);
});

cityInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') searchBtn.click();
});

function showError(msg) {
  errorEl.textContent = msg;
  errorEl.classList.remove('hidden');
  weatherEl.classList.add('hidden');
}

// Mapeamento de imagens por clima
const weatherImages = {
  "Clear": "imagens/sol.jpg",
  "Clouds": "imagens/nublado.jpg",
  "Rain": "imagens/chuva.jpg",
  "Drizzle": "imagens/chuva.jpg",
  "Thunderstorm": "imagens/tempestade.jpg",
  "Snow": "imagens/neve.jpg",
  "Mist": "imagens/nublado.jpg",
  "Fog": "imagens/nublado.jpg"
};

async function fetchWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&lang=pt_br&appid=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    if (res.ok) {
      document.getElementById('city').textContent = `${data.name}, ${data.sys.country}`;
      document.getElementById('description').textContent = data.weather[0].description;
      document.getElementById('temp').textContent = Math.round(data.main.temp);
      document.getElementById('feels').textContent = Math.round(data.main.feels_like);
      document.getElementById('humidity').textContent = data.main.humidity;
      document.getElementById('wind').textContent = data.wind.speed;

      errorEl.classList.add('hidden');

      // Ícone do clima
      iconEl.src = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      iconEl.alt = data.weather[0].description;

      // Imagem do clima
      const clima = data.weather[0].main; // "Clear", "Clouds", etc.
      if (weatherImages[clima]) {
        cityImageEl.src = weatherImages[clima];
        cityImageEl.alt = clima;
      } else {
        cityImageEl.src = "";
        cityImageEl.alt = "Clima";
      }

      // animação suave
      weatherEl.classList.remove('hidden');
      weatherEl.classList.remove('show');
      void weatherEl.offsetWidth;
      weatherEl.classList.add('show');

    } else {
      showError(data.message || 'Cidade não encontrada.');
    }
  } catch (err) {
    showError('Erro na requisição. Verifique sua conexão.');
  }
}
