const {MongoClient} = require("mongodb");
const url = "mongodb://localhost:27017";
const client =new MongoClient(url);

async function conn() {
    try{
        await client.connect();
        console.log("Connection successful");
        
        const database = client.db("Library");
        console.log("Database created successfully");
        
        const book = database.collection("Book");
        console.log("Collection created successfully");
        
        // const result = await book.insertOne({name : "Harry potter", price : 599});
//         const result = await book.insertMany([
//     {
//         name: "Harry Potter and the Philosopher's Stone",
//         author: "J.K. Rowling",
//         price: 599,
//         stock: 25
//     },
//     {
//         name: "The Hobbit",
//         author: "J.R.R. Tolkien",
//         price: 450,
//         stock: 18
//     },
//     {
//         name: "1984",
//         author: "George Orwell",
//         price: 399,
//         stock: 30
//     },
//     {
//         name: "The Alchemist",
//         author: "Paulo Coelho",
//         price: 350,
//         stock: 20
//     },
//     {
//         name: "Atomic Habits",
//         author: "James Clear",
//         price: 550,
//         stock: 35
//     },
//     {
//         name: "The Great Gatsby",
//         author: "F. Scott Fitzgerald",
//         price: 299,
//         stock: 15
//     },
//     {
//         name: "Pride and Prejudice",
//         author: "Jane Austen",
//         price: 320,
//         stock: 22
//     },
//     {
//         name: "Rich Dad Poor Dad",
//         author: "Robert Kiyosaki",
//         price: 499,
//         stock: 28
//     },
//     {
//         name: "The Book Thief",
//         author: "Markus Zusak",
//         price: 425,
//         stock: 12
//     },
//     {
//         name: "Ikigai",
//         author: "Héctor García",
//         price: 399,
//         stock: 40
//     }
// ]);

// console.log("Books inserted successfully");

//      find 
    // get all book details
        // let data = await book.find().toArray();
        // console.log(data);
        
        //get dateils for book with price 399 and stock is 40
        // let data = await book.find({price : 399, stock : 40}).toArray()
        // console.log(data);
        
        // let data = await book.find({price : {$gt:450}}).toArray()
        // console.log(data);

        // / const AllBook=await book.find({$or:[{price:450},{authorName:"Paulo Coelho"}]}).toArray() // or operator 
        // const AllBook=await book.find({},{projection:{price:1,authorName:1,_id:0,author:1}}).toArray() // include projection
        // const AllBook=await book.find({},{projection:{authorName:0,_id:0,author:0}}).toArray() // exclude projection
        // const AllBook=await book.find({price:{$lt:350}},{projection:{authorName:0,_id:0,author:0}}).toArray() // exclude projection with condition
        // const AllBook=await book.find({price:{$lt:350}},{projection:{authorName:0,_id:0,author:0}}).sort({name:1}).toArray() // sort
        // const AllBook=await book.find({price:{$lt:350}},{projection:{authorName:0,_id:0,author:0}}).sort({name:-1}).toArray() // sort
        // const AllBook=await book.find({},{projection:{authorName:0,_id:0,author:0}}).limit(10).toArray() // limit
        // const AllBook=await book.find({},{projection:{authorName:0,_id:0,author:0}}).skip(15).toArray() // skip
        // const AllBook=await book.find({},{projection:{authorName:0,_id:0,author:0}}).sort({name:-1}).skip(5).limit(10).toArray() // projection & sort & limit &skip 
        // const AllBook=await book.findOne({authorName:"Paulo Coelho"}) //Returns One documents in that collection

    } catch(error) {
        console.log("Connection failed");
    } finally {
        client.close();
    }
}

conn()