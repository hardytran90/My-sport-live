import express from "express";
import axios from "axios";
import "dotenv/config";

const app = express();
const port = 5005;
const API_KEY = process.env.API_KEY;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.get("/", async (req, res) => {
    try {
    const today = new Date().toISOString().split("T")[0];

    const result = await axios.get("https://v3.football.api-sports.io/fixtures", {
        params: { league: 39, season: 2024, date: today, },
        headers: { "x-apisports-key": process.env.API_KEY },
    });
    console.log("status: ", result.status);
    console.log("Data: ", result.data);
    console.log("API KEY:", process.env.API_KEY);

    const fixtures = result.data.response;
    console.log(fixtures);
    res.render("index.ejs", { fixtures: fixtures });
    } catch (error) {
        console.log(error.response?.data);
        res.status(500).send("Failed to load sport list!")
    }
});

app.get("/standings", async (req, res) => {
    try {
        const result = await axios.get("https://v3.football.api-sports.io/standings", {
            params: { league: 39, season: 2024 },
            headers: { "x-apisports-key": process.env.API_KEY },
        });
        const leagueData = result.data.response[0].league;
        const teams = leagueData.standings[0];
        res.render("standings.ejs", { 
            leagueName: leagueData.name,
            leagueLogo: leagueData.logo,
            season: leagueData.season,
            teams: teams,
         });
    } catch (error) {
        console.log(error.response?.data);
        res.status(500).send("Failed to load standings!");
    }
})

app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
})
