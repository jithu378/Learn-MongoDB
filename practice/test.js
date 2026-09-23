const {MongoClient} = require ("mongodb");
const client = new MongoClient("mongodb://localhost:27017");
async function conn() {
    try{
        await client.connect();
        console.log("Connection successful");

        const database = client.db("GameStore");
        console.log("Database created successfully");
        
        const table = database.collection("Game");
        console.log("Collection created successfully");

    } catch(error){
        console.log("Connection failed");
    } finally {
        client.close();
    }
}

conn();