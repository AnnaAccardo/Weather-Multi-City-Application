const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

/*
    ⚠️ IMPORTANTE:
    Open-Meteo geocoding funziona meglio con NOMI IN INGLESE.

    Esempi:
    - Rome (NON Roma)
    - Milan (NON Milano)
    - Florence (NON Firenze)
*/

app.get("/api/weather", async (req, res) => {
    const cityParam = req.query.city;
    const country = req.query.country;

    if (!cityParam) {
        return res.status(400).json({
            error: "Parametro 'city' mancante"
        });
    }

    const cities = cityParam.split(",").map(c => c.trim());

    try {
        const results = [];

        for (const city of cities) {

            // 🌍 GEOCODING (solo inglese consigliato)
            const geoRes = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`
            );

            const geoData = await geoRes.json();

            if (!geoData.results || geoData.results.length === 0) {
                results.push({
                    city,
                    error: "City not found (use English names: e.g. Rome, Milan, Florence)"
                });
                continue;
            }

            const place = geoData.results[0];

            const weatherRes = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current_weather=true`
            );

            const weatherData = await weatherRes.json();

            results.push({
                city: place.name,
                country: place.country,
                temperature: weatherData.current_weather?.temperature ?? null,
                windspeed: weatherData.current_weather?.windspeed ?? null,
                weathercode: weatherData.current_weather?.weathercode ?? null
            });
        }

        res.json({
            warning: "⚠️ IMPORTANT: Use English city and country names (e.g. Rome, Milan, Florence, Italy). Other languages are not supported.",
            query: {
                cities,
                country: country || null
            },
            results
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Internal server error"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});