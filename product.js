const {MongoClient} = require ("mongodb");
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
async function conn(){
    try{
        await client.connect();
        console.log("Connection successful");
        const database = client.db("Product");
        console.log("Database created successfully");
        const items = database.collection("Items");
        console.log("Collection created successfully");

//         const result = await items.insertMany([
//     {
//         productName: "Wireless Mouse",
//         price: 599,
//         stock: 25
//     },
//     {
//         productName: "Mechanical Keyboard",
//         price: 1499,
//         stock: 15
//     },
//     {
//         productName: "USB-C Cable",
//         price: 299,
//         stock: 40
//     },
//     {
//         productName: "Bluetooth Speaker",
//         price: 1299,
//         stock: 20
//     },
//     {
//         productName: "Laptop Stand",
//         price: 899,
//         stock: 18
//     },
//     {
//         productName: "Webcam",
//         price: 1999,
//         stock: 10
//     },
//     {
//         productName: "Gaming Headset",
//         price: 2499,
//         stock: 12
//     },
//     {
//         productName: "Power Bank",
//         price: 1099,
//         stock: 30
//     },
//     {
//         productName: "Smart Watch",
//         price: 2999,
//         stock: 8
//     },
//     {
//         productName: "Phone Charger",
//         price: 749,
//         stock: 35
//     }
// ]);
// console.log("Products inserted successfully");


    // let update = await items.updateOne({productName : "Laptop"},{$set:{stock : 25}}); // update stock of laptop
    // let update = await items.updateOne({productName : "Laptop"},{$set:{stock : 25}},{upsert:true});
    // let update = await items.updateOne({productName : "WebCam"},{$set:{stock : 55, price : 2499}},{upsert:true});

    // updateMany
    // let update = await items.updateMany({},{$set:{stock : 100}}); // update stock of all products
    let update = await items.updateMany({},{$set:{stock : 100}});
    console.log(update);
    } catch(error){
        console.log("connection failed");
    } finally {
        client.close();
    }
}

conn();
