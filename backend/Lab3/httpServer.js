import http from 'http';
// import os from 'os';

    const server=http.createServer((req,res)=>{
    const url=req.url;
    const method=req.method;

    const array = [2, 3, 2, 3, 2, 9];

    const userdata = {
        id: " ",
        name: "",
        email: ""
    };
    
    if(url=="/msg" && method=="GET"){
        res.statusCode=200;
        res.setHeader("Content-Type", "text/plain")
        res.write("Hello,welcome to backend");
        res.end();
    } else if (url =="/sys" && method == "GET") {
        res.statusCode=200;
        res.setHeader("Content-Type", "text/plain")
        res.write("System information will be shown here");
        res.end();
    }else if(url == "/users" && method =="GET"){
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain");
        res.write(JSON.stringify(array));
        res.end();
    }else if(url=="/create" && method=="POST"){
        let body="";
        req.on("data", (content) => {
            body += content;
        });
        req.on("end", () => {
            try {
                const user = JSON.parse(body);
                res.statusCode = 201;
                res.setHeader("Content-Type", "application/json");
                res.end(JSON.stringify(user));
            } catch {
                res.statusCode = 400;
                res.setHeader("Content-Type", "text/plain");
                res.end("Invalid JSON");
            }
        });
    } else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/plain");
        res.end("Not found");
    }
});

server.listen(3000, () => {
    console.log(`Server is running on port number 3000`);
});
