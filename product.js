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

        // const result = await items.insertMany([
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
//     },
//         { _id: 1, customer: "John", product: "Laptop", amount: 1200, city: "NYC" },
// { _id: 2, customer: "Sarah", product: "Phone", amount: 800, city: "LA" },
// { _id: 3, customer: "John", product: "Mouse", amount: 25, city: "NYC" },
// { _id: 4, customer: "Mike", product: "Laptop", amount: 1200, city: "LA" },
// { _id: 5, customer: "Sarah", product: "Keyboard", amount: 50, city: "LA" },
// { _id: 6, customer: "John", product: "Monitor", amount: 300, city: "NYC" }
// ]);
// console.log("Products inserted successfully");


    // let update = await items.updateOne({productName : "Laptop"},{$set:{stock : 25}}); // update stock of laptop
    // let update = await items.updateOne({productName : "Laptop"},{$set:{stock : 25}},{upsert:true});
    // let update = await items.updateOne({productName : "WebCam"},{$set:{stock : 55, price : 2499}},{upsert:true});

    // updateMany
    // let update = await items.updateMany({},{$set:{stock : 100}}); // update stock of all products
    // let update = await items.updateMany({},{$set:{stock : 100}});
    // console.log(update);

    // let result = await items.aggregate([
    //     {
    //         $group: {
    //             _id : "$customer",
    //             totalOrders: { $sum : 1}
    //         }
    //     }
    // ]).toArray();
    // console.log(result);

    // let result = await items.aggregate([
    //     {
    //         $group : {
    //             _id : "$customer",
    //             totalSpent : { $sum : "$amount"}
    //         }
    //     }
    // ]).toArray();
    // console.log(result);

    // let result = await items.aggregate([
    //     {
    //         $group : {
    //             _id : "$customer",
    //             totalOrders : { $sum : 1},
    //             totalSpend : { $sum : "$amount"},
    //             averageAmount : {$avg : "$amount"},
    //             minAmount : {$min : "$amount"},
    //             maxAmount : {$max : "$amount"}
    //         } 
    //     }
    // ]).toArray();
    // console.log(result);

    // let result = await items.aggregate([
    //     {
    //         $match : {
    //             city : "NYC"
    //         }
    //     }, 
    //     {
    //         $group : {
    //             _id : "$customer",
    //             totalSpend : { $sum : "$amount"}
    //         }
    //     }
    // ]).toArray();
    // console.log(result);

    let result = await items.aggregate([
        {
            $group : {
                _id : "$customer",
                totalSpend : { $sum : "$amount"}
            }
        },
        // {
        //     $match : {
        //         totalSpend : { $gt : 1000}
        //     }
        // },
        {
            $sort : { totalSpend : -1}
        },
        {
            $limit : 2
        }
    ]).toArray();
    console.log(result);

    } catch(error){
        console.log("connection failed");
    } finally {
        client.close();
    }
}

conn();
