
const http = require("http");
const employees = require("./Employee");

console.log("Lab 03 - NodeJs");

// Define server port
const port = process.env.PORT || 8081;

// Create HTTP server using Node.js core API
const server = http.createServer((req, res) => {
    if (req.method !== "GET") {
        res.writeHead(405, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: http.STATUS_CODES[405] }));
        return;
    }

    switch (req.url) {
        case "/":
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end("<h1>Welcome to Lab Exercise 03</h1>");
            break;

        case "/employee":
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(employees));
            break;

        case "/employee/names":
            res.writeHead(200, { "Content-Type": "application/json" });
            const names = employees
                .map(emp => `${emp.firstName} ${emp.lastName}`)
                .sort();
            res.end(JSON.stringify(names));
            break;

        case "/employee/totalsalary":
            res.writeHead(200, { "Content-Type": "application/json" });
            const totalSalary = employees.reduce((sum, emp) => sum + emp.Salary, 0);
            res.end(JSON.stringify({ total_salary: totalSalary }));
            break;

        default:
            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: http.STATUS_CODES[404] }));
    }
});

// Start server
server.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
