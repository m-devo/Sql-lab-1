import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { connectToDatabase, sendQuery } from "./config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()

dotenv.config()
const port = process.env.PORT

app.use(cors())
app.use(express.json())
app.use(express.static(__dirname));


app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, "index.html"))
});

app.post('/connect', function(req, res) {
    const { host, user, password } = req.body;

    connectToDatabase(host, user, password, function(err) {
        if (err) {
            res.status(500).json(
                { error: "Connection has failed: " + err.message }
            )
            return
        }
        res.json(
            { message: "Connected successfully" }
        )
    })
})

app.post('/query', function(req, res) {
    const { query } = req.body;

    sendQuery(query, function(err, results) {
        if (err) {
            res.status(500).json(
                { error: "Query has failed: " + err.message }
            )
            return
        }
        res.json(results);
    })
})


app.post('/add-db', function(req, res) {
    const { dbName } = req.body;
    sendQuery('CREATE DATABASE ??;', [dbName], function(err, results) {
        if (err) {
            return res.status(500).json({ error: "Query failed: " + err.message });
        }
        res.json({ message: `Database ${dbName} created!`, results });
    });
});

app.post('/add-user', function(req, res) {
    const { newUser, newPass, dbPrivileges } = req.body;
    
    sendQuery("CREATE USER ??@'localhost' IDENTIFIED BY ?;", [newUser, newPass], function(err1) {
        if (err1) {
            return res.status(500).json({ error: "Create User failed: " + err1.message });
        }

        const grantQuery = `GRANT ALL PRIVILEGES ON \`${dbPrivileges}\`.* TO ??@'localhost';`;
        sendQuery(grantQuery, [newUser], function(err2) {
            if (err2) {
                return res.status(500).json({ error: "Grant Privileges failed: " + err2.message });
            }

            sendQuery('FLUSH PRIVILEGES;', [], function(err3) {
                if (err3) {
                    return res.status(500).json({ error: "Flush Privileges failed: " + err3.message });
                }
                res.json({ message: `User ${newUser} created successfully on ${dbPrivileges}!` });
            });
        });
    });
});

app.post('/add-table', function(req, res) {
    const { selectedDb, tableName } = req.body;
    const safeQuery = `CREATE TABLE ??.?? (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255));`;
    
    sendQuery(safeQuery, [selectedDb, tableName], function(err, results) {
        if (err) {
            return res.status(500).json({ error: "Create Table failed: " + err.message });
        }
        res.json({ message: `Table ${tableName} created in ${selectedDb}!`, results });
    });
});

app.listen(port, function() {
    console.log(`Server running at http://localhost:${port}`);
})


