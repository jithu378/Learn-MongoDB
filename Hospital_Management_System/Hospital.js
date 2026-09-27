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

        // const departmentsData = await departments.insertMany([
        //     {
        //         _id: 1,
        //         departmentName: "Cardiology"
        //     },
        //     {
        //         _id: 2,
        //         departmentName: "Neurology"
        //     },
        //     {
        //         _id: 3,
        //         departmentName: "Orthopedics"
        //     },
        //     {
        //         _id: 4,
        //         departmentName: "Pediatrics"
        //     },
        //     {
        //         _id: 5,
        //         departmentName: "Dermatology"
        //     }
        // ]);
        // console.log("Department data inserted successfully");

        // const doctorsData = await doctors.insertMany([
        //     {
        //         _id: 1,
        //         doctorName: "Dr. Williams",
        //         departmentId: 1
        //     },
        //     {
        //         _id: 2,
        //         doctorName: "Dr. Brown",
        //         departmentId: 1
        //     },
        //     {
        //         _id: 3,
        //         doctorName: "Dr. Davis",
        //         departmentId: 3
        //     },
        //     {
        //         _id: 4,
        //         doctorName: "Dr. Miller",
        //         departmentId: 3
        //     },
        //     {
        //         _id: 5,
        //         doctorName: "Dr. Anderson",
        //         departmentId: 2
        //     },
        //     {
        //         _id: 6,
        //         doctorName: "Dr. Wilson",
        //         departmentId: 4
        //     },
        //     {
        //         _id: 7,
        //         doctorName: "Dr. Taylor",
        //         departmentId: 4
        //     },
        //     {
        //         _id: 8,
        //         doctorName: "Dr. Johnson",
        //         departmentId: 5
        //     }
        // ]);
        // console.log("Doctor data inserted successfully");

    } catch(error){
        console.log("Connection failed");
    } finally {
        console.log("Connection closing...")
        client.close();
    }
}

conn();
