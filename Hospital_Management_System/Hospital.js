const {MongoClient} = require ("mongodb");
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
async function conn(){
    try{
        await client.connect();
        console.log("Connection successful");
        const database = client.db("Hospital");
        console.log("Database created successfully");
        const department = database.collection("Department");
        console.log("Collection created successfully");
        const doctor = database.collection("Doctor");
        console.log("Collection created successfully");
        const patient = database.collection("Patient");
        console.log("Collection created successfully");
        const appointments = database.collection("Appointments");
        console.log("Collection created successfully");

        

    } catch(error){
        console.log("connection failed");
    } finally {
        client.close();
    }
}

conn();
