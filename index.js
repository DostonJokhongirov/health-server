import { resolve } from "node:dns";
import http from "node:http";
import os, { platform } from "node:os";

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

// function isMemoryLow(limitMb) {
//     const freeMb = os.freemem() / 1024 ** 2
//     return freeMb < limitMb
// }

// const server = http.createServer((req, res) => {

//     if (req.method === "POST" && req.url === "/upload") {

//         if (isMemoryLow(500)) {
//             res.writeHead(503, {"Content-Type": "application/json"})
//             res.end(JSON.stringify({
//                 "status": "error",
//                 "reason": "LOW_MEMORY",
//                 "freeMemoryMb": Math.round(os.freemem() / 1024 ** 2),
//                 "message": "Server is under heavy load, try again later"
//             }));
//             return;
//         }

//         res.writeHead(200, {'Content-Type': 'application/json'})
//         res.end(JSON.stringify({
//             'status': 'ok',
//             'message': 'Operation started'
//         }))
//     }
// })

// server.listen(3000, () => {
//     console.log('Server is running on http://localhost:3000');
// })

// OS-SPESIFIC BEHAVIOUR

// const server = http.createServer((req, res) => {
//     const system = os.platform();

//     if (req.method === "GET") {
//         if (system === "linux") {
//             res.writeHead(200, { "Content-Type": "application/json" });
//             res.end(
//                 JSON.stringify({
//                     status: "ok",
//                     message: "Runnig on production server",
//                 }),
//             );
//         } else if (system === "win32") {
//             res.writeHead(200, { "Content-Type": "application/json" });
//             res.end(
//                 JSON.stringify({
//                     status: "ok",
//                     message: "Runnig on local host",
//                 }),
//             );
//         }
//     }

//     res.writeHead(404, {'Content-Type': 'application/json'})
//     res.end(JSON.stringify('Not found!'))
// });

// server.listen(3000)

// MEMORY USAGE

// let totalMem = Math.round(os.totalmem() / 1024 ** 2)
// let usedMem = ((os.totalmem() - os.freemem()) / 1024 ** 3).toFixed(1)
// let usedMemPer = Math.round(((os.totalmem() - os.freemem()) / 1024 ** 2) * 100 / totalMem)
// let freeMem = (os.freemem() / 1024 ** 3).toFixed(1)

// setInterval(() => {
//     console.log({
//         usedGb: `${usedMem}(${usedMemPer}%)`,
//         freeGb: freeMem
//     });
// }, 5000)

// CPU LOAD AWARENESS

// function getCpuUsage() {
//     const start = os.cpus()

//     return new Promise(resolve => {
//         setTimeout(() => {
//             const end = os.cpus()

//             let idleDiff = 0
//             let totalDiff = 0

//             for (let i = 0; i < start.length; i++) {
//                 const startTimes = start[i].times
//                 const endTimes = end[i].times

//                 const idle = endTimes.idle - startTimes.idle

//                 const total = 
//                 (endTimes.user - startTimes.user) +
//                 (endTimes.sys - startTimes.sys) +
//                 (endTimes.irq - startTimes.irq) +
//                 (endTimes.nice - startTimes.nice) +
//                 idle;

//                 idleDiff += idle
//                 totalDiff += total
//             }

//             const usage = 100 - (idleDiff / totalDiff) * 100
//             resolve(usage.toFixed(1))
//         }, 1000);
//     })
// }

// const cpu = await getCpuUsage()
// console.log(`CPU usage: ${cpu}%`);

// SYSTEM INFO LOGGER ON APP START

// function systemInfo() {
//     return {
//         os: `${os.platform} ${os.arch()}`,
//         "CPU cores": os.cpus().length,
//         RAM: `${Math.round(os.totalmem() / 1024 ** 3)}GB`,
//         Node: process.version
        
//     }
// }

// console.log(systemInfo());


// USER-FRIENDLY MEMORY FORMATTER

// function memoryFormatter(memory, format) {
//     if (format == 'KB') {
//         return `${(memory / 1024).toFixed(1)}KB`;
//     } else if (format == 'MB') {
//         return `${(memory / 1024 ** 2).toFixed(1)}MB`;
//     } else if (format == 'GB') {
//         return `${(memory / 1024 ** 3).toFixed(1)}GB`;
//     } else {
//         throw(new Error('400 Bad request'))
//     }
// }

// console.log(memoryFormatter(os.totalmem(), 'KB'));


// SMART REQUEST THROTLING

function canExeptRequest() {
    const freeRam = (os.freemem() / 1024 ** 2).toFixed(2)
    const cpus = os.cpus().length
    const system = os.platform()

    if (freeRam > 300 && cpus > 4 && system == 'linux') {
        return {allowed: true, reason: 'system is healthy '}
    }

    return {error: 503, reason: 'system is under heavy load, try again later!'}
}

console.log(canExeptRequest());