const {MongoClient} = require ("mongodb");
const client = new MongoClient("mongodb://localhost:27017");

async function conn(){
    try{
        await client.connect();
        console.log("Connection successfull");
        const database = client.db("Hospital");
        console.log("Database created successfully");
        const departments = database.collection("Departments");
        const doctors = database.collection("Doctors");
        const patients = database.collection("Patients");
        const appointments = database.collection("Appointments");

        const data = await departments.insertMany([
            {
                departmentId: 1,
                departmentName: "Cardiology"
            },
            {
                departmentId: 2,
                departmentName: "Neurology"
            },
            {
                departmentId: 3,
                departmentName: "Orthopedics"
            },
            {
                departmentId: 4,
                departmentName: "Pediatrics"
            },
            {
                departmentId: 5,
                departmentName: "Dermatology"
            }
        ]);
        console.log("Department data inserted successfully");


    } catch(error){
        console.log("Connection failed");
    } finally {
        console.log("Connection closing...")
        client.close();
    }
}

conn();
