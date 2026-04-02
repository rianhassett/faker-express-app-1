import express from "express";
import pfp from 'random-pfp'
const app = express();
const PORT = 3000;

// Middleware (optional)
app.use(express.json());
app.use('/styles', express.static('styles'));

// Routes
app.get("/", (req, res) => {
    res.render("main.ejs");
});

app.get("/generatorPage", (req, res) => {
    res.render("generatorOptions.ejs");
});

app.get("/getData", async (req, res) => {
    const type = req.query.type
    const gender = req.query.gender
    let apiData
    // res.send(`Hello ${type}`)
    if(type==='user'){ //generate a user
        apiData = await fetch(`https://fakerapi.it/api/v2/users?_quantity=1&_gender=${gender}}`)
    }else{ //generate a person
        apiData = await fetch(`https://fakerapi.it/api/v2/persons?_quantity=1&_gender=${gender}`)
    }
    let dataJSON = await (apiData.json())
    let name = (dataJSON['data'][0]['firstname'] + ' ' + dataJSON['data'][0]['lastname'])
    const dataObj = dataJSON.data[0]
    // await console.log(dataObj)

    res.render('generator.ejs',{dataObj,type,name})
})

app.get("/generatePFP", async (req, res) => {
    var npmPFP = await pfp()
    res.render('generateProfilePhoto.ejs',{pfp : npmPFP})
});

app.get("/howTo", async (req, res) => {
    var npmPFP = await pfp()
    res.render('howTo.ejs',{pfp : npmPFP})
});

// app.get("/about", (req, res) => {
//     res.send("About Page");
// });

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
