const { resolve } = require("dns");
const {MongoClient} = require ("mongodb");
const client = new MongoClient("mongodb://localhost:27017");

const readline = require ("readline");
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});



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

        function askQuestion(query){
            return new Promise((resolve) => {
                rl.question(query, (answer) => {
                    resolve(answer);
                });
            });
        }

        async function acceptData(){
            const existingUser = await askQuestion("Are you a new user or not (y/n) : ");
            
            if(existingUser.toLowerCase() == "y"){
                const name = await askQuestion("Enter your name : ");
                const age = await askQuestion("Enter your age : ");
                const phone = await askQuestion("Enter your phone number : ");

                const getPatient = await patients.find().sort({_id : -1}).limit(1).toArray();
                let id;
                if(getPatient.length == 0){
                    id = 100;
                    console.log(id);
                } else {
                    id = getPatient[0]._id + 1;
                    console.log(id);
                }

                const patientsData = await patients.insertOne({
                    _id : id,
                    patientName : name,
                    patientAge : age,
                    patientPhone : phone
                });
                

            }

            rl.close();

        }
        await acceptData();

    } catch(error){
        console.log("Connection failed");
    } finally {
        console.log("Connection closing...")
        client.close();
    }
}

conn();
