import fs from "node:fs/promises";

const filepath= "userdata.txt";

async function createFile(content){
    try{
        await fs.writeFile(filepath,content,"utf8");
        console.log("File created successfully");
    }catch(err){
        console.log("error found ", err);
    }
}

async function readFile(){
    try{
        const content=await fs.readFile(filepath,"utf8");
        console.log(content);
    }catch(err){
        console.log("error found", err);
    }
}

async function appendFile(content){
    try{
        await fs.appendFile(filepath,content,"utf8");
        console.log("File modified successfully");
    }catch(err){
        console.log("error found ", err);
    }
}

async function deleteFile(){
    try{
        await fs.unlink(filepath);
        console.log("File deleted successfully");
    }catch(err){
        console.log("error found ", err);
    }
}


async function run() {
    await createFile("Hello World");
    await readFile();
    await appendFile(". I am abhishek");
    await readFile();
    await deleteFile();
}

run();
