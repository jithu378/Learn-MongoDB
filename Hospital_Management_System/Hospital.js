const { resolve } = require("dns");
const { MongoClient } = require("mongodb");

// MongoDB connection
const client = new MongoClient("mongodb://localhost:27017");

// Readline setup keeps prompts interactive while database work is running.
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Connect once so all patient and appointment operations share this client.
async function conn() {
    try {
        await client.connect();
        console.log("App starting");

        // Database and collections
        const database = client.db("Hospital");
        console.log("Database created successfully");

        const departments = database.collection("Departments");
        const doctors = database.collection("Doctors");
        const patients = database.collection("Patients");
        const appointments = database.collection("Appointments");

        // Optional sample data can be inserted here when setting up the database.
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

        // Helper functions
        function askQuestion(query) {
            return new Promise((resolve) => {
                rl.question(query, (answer) => {
                    resolve(answer);
                });
            });
        }

        // Patient ID verification ensures actions use the signed-in patient's ID.
        async function verifyPatientId(id) {
            let getId;

            while (true) {
                getId = Number(await askQuestion("Enter your ID : "));

                if (getId == id) {
                    return getId;
                }

                console.log("Enter your Correct ID!");
            }
        }

        // Existing patient verification prevents appointments for unknown IDs.
        async function verifyExistingPatient() {
            while (true) {
                const existingId = Number(await askQuestion("Enter your ID : "));
                const checkPatient = await patients.findOne({ _id: existingId });

                if (checkPatient) {
                    return existingId;
                }

                console.log("Invalid ID. Enter your correct ID!");
            }
        }

        function showOptions() {
            console.log("1. Book your Appointments.");
            console.log("2. View your Appointments.");
            console.log("3. Exit.");
        }

        // Patient menu
        async function patientMenu(id) {
            showOptions();
            let run = true;
            while (run) {
                console.log();
                const option = Number(await askQuestion("Please enter your choice : "));
                let getId;

                switch (option) {
                    case 1:
                        // Appointment booking uses the selected department and doctor.
                        getId = await verifyPatientId(id);

                        console.log();
                        console.log("....Available departments....");
                        const departmentList = await departments.find().toArray();
                        for (let data of departmentList) {
                            console.log(`ID : ${data._id} | ${data.departmentName}`);
                        }

                        console.log();
                        const departmentOption = Number(await askQuestion("Enter the ID of the department you want to visit : "));
                        const doctorsList = await doctors.find({ departmentId: departmentOption }).toArray();
                        for (let data of doctorsList) {
                            console.log(`ID : ${data._id} | ${data.doctorName}`);
                        }

                        const doctorOption = Number(await askQuestion("Enter the ID of the doctor you want to visit : "));
                        const getAppointment = await appointments.find().sort({ _id: -1 }).limit(1).toArray();

                        let APid;
                        if (getAppointment.length == 0) {
                            APid = 1;
                        } else {
                            APid = getAppointment[0]._id + 1;
                        }

                        const appointmentData = await appointments.insertOne({
                            _id: APid,
                            patientId: getId,
                            appointmentDepartment: departmentOption,
                            appointmentDoctor: doctorOption,
                            appointmentBooking: new Date()
                        });
                        console.log("Appointment booked");
                        break;

                    case 2:
                        // Appointment viewing shows records linked to this patient.
                        getId = await verifyPatientId(id);

                        const appointmentList = await appointments.find({ patientId: getId }).toArray();
                        for (let data of appointmentList) {
                            console.log(`Appointment ID : ${data._id} | Department : ${data.appointmentDepartment} | Doctor: ${data.appointmentDoctor} | Booking : ${data.appointmentBooking}`);
                        }

                        break;

                    case 3:
                        run = false;
                        break;

                    default:
                        console.log("Enter a valid choice (1, 2 or 3)");
                        break;
                }
            }
        }

        async function acceptData() {
            const existingUser = await askQuestion("Are you a new user or not (Y/N) : ");

            if (existingUser.toLowerCase() == "y") {
                // New user validation keeps invalid details out of the patient record.
                let name;
                while (true) {
                    name = await askQuestion("Enter your name : ");
                    if (/^[A-Za-z ]+$/.test(name) && name.trim() !== "") {
                        break;
                    }
                    console.log("Enter a valid name!");
                }

                let age;
                while (true) {
                    age = Number(await askQuestion("Enter your age : "));
                    if (age > 0 && age <= 200) {
                        break;
                    }
                    console.log("Enter a valid age!");
                }

                let phone;
                while (true) {
                    phone = await askQuestion("Enter your phone number : ");
                    if (phone.length == 10 && !isNaN(phone)) {
                        break;
                    }
                    console.log("Enter a 10-digit Phone number!");
                }

                // Patient ID generation continues from the largest existing ID.
                const getPatient = await patients.find().sort({_id : -1}).limit(1).toArray();

                let id;
                if (getPatient.length == 0) {
                    id = 101;
                }
                else {
                    id = getPatient[0]._id + 1;
                }

                // Patient insertion stores the validated details with the generated ID.
                const patientsData = await patients.insertOne({
                    _id: id,
                    patientName: name,
                    patientAge: age,
                    patientPhone: phone
                });

                console.log(`Your ID is: ${id}. You need this id for further operations!!`);
                console.log("Welcome");
                console.log();

                await patientMenu(id);
            } else if (existingUser.toLowerCase() == "n") {
                const existingId = await verifyExistingPatient();

                await patientMenu(existingId);
            }

            rl.close();
        }

        await acceptData();
    } catch (error) {
        console.log("Connection failed");
    }
    finally {
        // Program exit / cleanup closes both interactive input and the database client.
        console.log("App closing...")
        client.close();
    }
}

conn();
