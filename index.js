const http = require("http");
const fs = require("fs/promises");
const {addRecord} = require("./db");

//util functions
//function to read file data
async function renderHtml(fileName, res) {
    const data = await fs.readFile(fileName);
    res.end(data);
}

const server = http.createServer((req, res) => {
    //handling get requests
    if (req.method == "GET") {
        let file;
        if (req.url == "/") {
            file = "index.html";
        }
        else if (req.url == "/login") {
            file = "Login.html";
        }
        else if (req.url == "/register") {
            file = "Register.html";
        }
        else if (req.url.endsWith(".css")) {
            file = req.url.slice(1);
        }

        if (file) {
            renderHtml(file, res);
        }
        else {
            res.end("404 Page Not Found");
        }
    }

    //handling post requests
    else if (req.method == "POST") {
        //Register submit route
        if (req.url == "/submit-register") {
            let data = "";
            req.on("data", (chunk) => {
                data += chunk;
            })

            req.on("end", () => {
                data = JSON.parse(data);
                const response = addRecord(data)
                res.end(response);
            })
        }
    }

    else {
        res.end("No Route Matched");
    }
})

const PORT = 4400;
server.listen(PORT, () => {
    console.log(`Server is running at port: ${PORT}`);
})