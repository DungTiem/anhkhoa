export default async function handler(req, res) {
  const apiKey = "THAY_API_KEY_CUA_BAN"; // Thay API key OpenWeatherMap vào đây

  try {
    const ip = req.headers["x-forwarded-for"]?.split(",")[0] || req.socket.remoteAddress;

    const locRes = await fetch(`https://ipapi.co/${ip}/json/`);
    const locData = await locRes.json();

    if (!locData.latitude || !locData.longitude) {
      return res.status(400).json({ error: "Không lấy được vị trí" });
    }

    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${locData.latitude}&lon=${locData.longitude}&appid=${apiKey}&units=metric`
    );
    const weatherData = await weatherRes.json();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).json({
      city: weatherData.name,
      temp: Math.round(weatherData.main.temp),
      condition: weatherData.weather[0].main
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}