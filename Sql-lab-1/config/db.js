import mysql from "mysql2"; 
let connection = null;

function connectToDatabase(host, user, password, callback) {
    if (connection) {
        connection.end();
        connection = null;
    }

    connection = mysql.createConnection({
        host: host,
        user: user,
        password: password
    });

    connection.connect(function(err) {
        if (err) {
            connection = null;
        }
        callback(err);
    });
}

function sendQuery(query, params, callback) {
    if (!connection) {
        callback(new Error("Not connected. Please connect first."), null);
        return;
    }
    connection.query(query, params, function(err, results) {
        callback(err, results);
    });
}

export { connectToDatabase, sendQuery};