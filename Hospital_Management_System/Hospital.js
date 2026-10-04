const { resolve } = require("dns");
const { MongoClient } = require("mongodb");

// connect to MongoDB
const client = new MongoClient("mongodb://localhost:27017");

// set up readline for user input
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// start the app
async function conn() {
    try {
        await client.connect();
        console.log("App starting");

        // get the database and collections
        const database = client.db("Hospital");
        // console.log("Database created successfully");

        const departments = database.collection("Departments");
        const doctors = database.collection("Doctors");
        const patients = database.collection("Patients");
        const appointments = database.collection("Appointments");

        // sample data for departments and doctors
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

        // take input from the user
        function askQuestion(query) {
            return new Promise((resolve) => {
                rl.question(query, (answer) => {
                    resolve(answer);
                });
            });
        }

        // check the entered ID with the current patient's ID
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

        // check if the entered patient ID is in the database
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

        // display the options for the patient
        function showOptions() {
            console.log("\n1. Book your Appointments.");
            console.log("2. View your Appointments.");
            console.log("3. Exit.");
        }

        // show patient menu
        async function patientMenu(id) {
            let run = true;

            while (run) {
                showOptions();
                console.log();
                const option = Number(await askQuestion("Please enter your choice : "));
                let getId;

                switch (option) {
                    case 1:
                        // book appointment
                        getId = await verifyPatientId(id);

                        console.log();
                        console.log("....Available departments....\n");

                        // get all departments from database
                        const departmentList = await departments.find().toArray();

                        // display all available departments
                        for (let data of departmentList) {
                            console.log(`ID : ${data._id} | ${data.departmentName}`);
                        }

                        console.log();

                        let departmentData;
                        while (true) {
                            const departmentOption = Number(await askQuestion("Enter the ID of the department you want to visit : "));

                            departmentData = await departments.findOne({
                                _id: departmentOption
                            });

                            if (departmentData) {
                                break;
                            }

                            console.log("Invalid department ID!");
                        }

                        // find doctors with the selected department
                        const doctorsList = await doctors.find({ departmentId: departmentData._id }).toArray();

                        // display the doctors
                        console.log();
                        for (let data of doctorsList) {
                            console.log(`ID : ${data._id} | ${data.doctorName}`);
                        }
                        console.log();

                        let doctorData;
                        while (true) {
                            const doctorOption = Number(await askQuestion("Enter the ID of the doctor you want to visit : "));

                            doctorData = await doctors.findOne({
                                _id: doctorOption,
                                departmentId: departmentData._id
                            });

                            if (doctorData) {
                                break;
                            }

                            console.log("Invalid doctor ID!");
                        }

                        // get the last appointment ID
                        const getAppointment = await appointments.find().sort({ _id: -1 }).limit(1).toArray();

                        // generate appointment ID
                        let APid;
                        if (getAppointment.length == 0) {
                            APid = "AP101";
                        } else {
                            APid = "AP" + (Number(getAppointment[0]._id.substring(2)) + 1);
                        }

                        // insert appointment data
                        const appointmentData = await appointments.insertOne({
                            _id: APid,
                            patientId: getId,
                            appointmentDepartment: departmentData.departmentName,
                            appointmentDoctor: doctorData.doctorName,
                            appointmentBooking: new Date()
                        });
                        console.log("Appointment booked");
                        break;

                    case 2:
                        // view appointments
                        getId = await verifyPatientId(id);

                        // find all appointments belonging to the patient
                        const appointmentList = await appointments.find({ patientId: getId }).toArray();
                        if (appointmentList.length == 0) {
                            console.log();
                            console.log("No appointment booked");
                        } else {
                            console.log();

                            // display all appointments
                            for (let data of appointmentList) {
                                console.log(`Appointment ID : ${data._id} | Department : ${data.appointmentDepartment} | Doctor: ${data.appointmentDoctor} | Booking : ${data.appointmentBooking.toLocaleString("en-IN", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                    hour: "numeric",
                                    minute: "2-digit",
                                    hour12: true
                                })}`);
                                }
                            }

                        break;

                    case 3:
                        // exit the menu if option 3 is selected
                        run = false;
                        break;

                    default:
                        console.log("Enter a valid choice (1, 2 or 3)");
                        break;
                }
            }
        }

        async function acceptData() {
            while (true) {
                const existingUser = await askQuestion("Are you a new user or not (Y/N) : ");

                if (existingUser.toLowerCase() == "y") {
                    // check new user details
                    // check name validation
                    let name;
                    while (true) {
                        name = await askQuestion("Enter your name : ");
                        if (/^[A-Za-z ]+$/.test(name) && name.trim() !== "") {
                            break;
                        }
                        console.log("Enter a valid name!");
                    }

                    // check age validation
                    let age;
                    while (true) {
                        age = Number(await askQuestion("Enter your age : "));
                        if (age > 0 && age <= 200) {
                            break;
                        }
                        console.log("Enter a valid age!");
                    }

                    // check phone validation
                    let phone;
                    while (true) {
                        phone = await askQuestion("Enter your phone number : ");
                        if (phone.length == 10 && !isNaN(phone)) {
                            break;
                        }
                        console.log("Enter a 10-digit Phone number!");
                    }

                    // get the last patient ID from the database
                    const getPatient = await patients.find().sort({ _id: -1 }).limit(1).toArray();

                    let id;
                    if (getPatient.length == 0) {
                        id = 101;
                    } else {
                        id = getPatient[0]._id + 1;
                    }

                    // insert patient data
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
                    break;
                } else if (existingUser.toLowerCase() == "n") {
                    // check the existing person's ID
                    const existingId = await verifyExistingPatient();

                    // show patient option menu
                    await patientMenu(existingId);
                    break;
                } else {
                    console.log("Enter valid option (Y/N)!");
                }
            }

            rl.close();
        }

        await acceptData();
    } catch (error) {
        console.log("Connection failed");
    } finally {
        // close the connection
        console.log("App closing...");
        client.close();
    }
}

conn();
