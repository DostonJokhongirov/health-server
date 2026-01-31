import http from "node:http";
import * as os from "node:os";

const server = http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/health") {
        const data = {
            "status": "ok",
            "platform": os.platform(),
            "arch": os.arch(),
            "memory": {
                "totalGB": (os.totalmem() / 1024 ** 3).toFixed(2),
                "freeGB": (os.freemem() / 1024 ** 3).toFixed(2)
            },
            "upTimeSeconds": `${Math.floor(os.uptime() / 3600)}h ${Math.floor((os.uptime() % 3600) / 60)}m ${Math.floor((os.uptime() % 3600) % 60) / 1}s`
        };

        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify(data));
        return;
    }

    res.writeHead(404);
    res.end("Not Found!")
})

server.listen(3000, () => {
    console.log("Server runnig on http://localhost:3000");m 
});