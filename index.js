import http from "node:http";
import os from "node:os";


// SERVER HEALTH CHECK

// const server = http.createServer((req, res) => {
//     if (req.method === "GET" && req.url === "/health") {
//         const data = {
//             "status": "ok",
//             "platform": os.platform(),
//             "arch": os.arch(),
//             "memory": {
//                 "totalGB": (os.totalmem() / 1024 ** 3).toFixed(2),
//                 "freeGB": (os.freemem() / 1024 ** 3).toFixed(2)
//             },
//             "upTimeSeconds": `${Math.floor(os.uptime() / 3600)}h ${Math.floor((os.uptime() % 3600) / 60)}m ${Math.floor((os.uptime() % 3600) % 60) / 1}s`
//         };

//         res.writeHead(200, {"Content-Type": "application/json"});
//         res.end(JSON.stringify(data));
//         return;
//     }

//     res.writeHead(404);
//     res.end("Not Found!")
// })

// server.listen(3000, () => {
//     console.log("Server runnig on http://localhost:3000");
// });


// LOW-MEMORY PROTECTION

function isMemoryLow(limitMb) {
    const freeMb = os.freemem() / 1024 ** 2
    return freeMb < limitMb
}

const server = http.createServer((req, res) => {

    if (req.method === "POST" && req.url === "/upload") {

        if (isMemoryLow(500)) {
            res.writeHead(503, {"Content-Type": "application/json"})
            res.end(JSON.stringify({
                "status": "error",
                "reason": "LOW_MEMORY",
                "freeMemoryMb": Math.round(os.freemem() / 1024 ** 2),
                "message": "Server is under heavy load, try again later"
            }));
            return;
        }

        res.writeHead(200, {'Content-Type': 'application/json'})
        res.end(JSON.stringify({
            'status': 'ok',
            'message': 'Operation started'
        }))
    }
})

server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
})