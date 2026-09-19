const {MongoClient} = require("mongodb"); 

const url = "mongodb://localhost:27017";

const client = new MongoClient(url);

async function conn(){
    try{
        await client.connect();
        console.log("Connection Successful");

        const database = client.db("College");
        console.log("Database created successfully");

        const students = database.collection("students");
        console.log("Collection created sucessfully");

        // const result = await students.insertOne({name : "Jithu Biju", age : 21});
        // console.log(result.insertedId);

        const result = await students.insertMany([
            {name : "Nandhu", age : 21, grade : "B", enrolled : true},
            {name : "Prabin", age : 22, enrolled : true},
        ]);
        console.log(result.insertedCount);
        console.log(result.insertedIds);

    } catch(error) {
        console.log("Connection failed");
    } finally {
        client.close();
        console.log("Connection closed....");
    }
}

conn();