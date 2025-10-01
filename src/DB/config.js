// db/connection.js
const mysql = require('mysql');
const config = require('../config');

const dbconfig = {
    host: config.mysql.host,
    user: config.mysql.user,
    password: config.mysql.password,
    database: config.mysql.database
};

let connection;

function handleDisconnect() {
    connection = mysql.createConnection(dbconfig);
    
    connection.connect((err) => {
        if (err) {
            console.error('[db error]', err);
            setTimeout(handleDisconnect, 2000);
        } else {
            console.log('DB connected');
        }
    });

    connection.on('error', (err) => {
        console.error('[db error]', err);
        if (err.code === 'PROTOCOL_CONNECTION_LOST') {
            handleDisconnect();
        } else {
            throw err;
        }
    });
}

handleDisconnect();

module.exports = connection;
