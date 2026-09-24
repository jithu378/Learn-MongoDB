const {MongoClient} = require ("mongodb");
const client = new MongoClient("mongodb://localhost:27017");
async function conn() {
    try{
        await client.connect(); 
        console.log("Connection successful");

        const database = client.db("GameStore");
        console.log("Database created successfully");
        
        const games = database.collection("Game");
        console.log("Collection created successfully");

// const result = await games.insertMany([
//     {
//         gameName: "Grand Theft Auto V",
//         developer: "Rockstar Games",
//         price: 1499,
//         genre: "Action",
//         platform: "PC",
//         stock: 15
//     },
//     {
//         gameName: "Red Dead Redemption 2",
//         developer: "Rockstar Games",
//         price: 1499,
//         genre: "Action",
//         platform: "PC",
//         stock: 10
//     },
//     {
//         gameName: "Cyberpunk 2077",
//         developer: "CD Projekt Red",
//         price: 1799,
//         genre: "RPG",
//         platform: "PC",
//         stock: 12
//     },
//     {
//         gameName: "The Witcher 3",
//         developer: "CD Projekt Red",
//         price: 599,
//         genre: "RPG",
//         platform: "PC",
//         stock: 25
//     },
//     {
//         gameName: "Elden Ring",
//         developer: "FromSoftware",
//         price: 2499,
//         genre: "RPG",
//         platform: "PC",
//         stock: 8
//     },
//     {
//         gameName: "Dark Souls III",
//         developer: "FromSoftware",
//         price: 1499,
//         genre: "RPG",
//         platform: "PC",
//         stock: 14
//     },
//     {
//         gameName: "God of War",
//         developer: "Santa Monica Studio",
//         price: 1999,
//         genre: "Action",
//         platform: "PC",
//         stock: 10
//     },
//     {
//         gameName: "Horizon Zero Dawn",
//         developer: "Guerrilla Games",
//         price: 999,
//         genre: "Action",
//         platform: "PC",
//         stock: 18
//     },
//     {
//         gameName: "Spider-Man Remastered",
//         developer: "Insomniac Games",
//         price: 1999,
//         genre: "Action",
//         platform: "PC",
//         stock: 7
//     },
//     {
//         gameName: "God of War Ragnarök",
//         developer: "Santa Monica Studio",
//         price: 2499,
//         genre: "Action",
//         platform: "PC",
//         stock: 9
//     },
//     {
//         gameName: "Forza Horizon 5",
//         developer: "Playground Games",
//         price: 999,
//         genre: "Racing",
//         platform: "PC",
//         stock: 20
//     },
//     {
//         gameName: "Need for Speed Heat",
//         developer: "Electronic Arts",
//         price: 999,
//         genre: "Racing",
//         platform: "PC",
//         stock: 16
//     },
//     {
//         gameName: "FIFA 24",
//         developer: "Electronic Arts",
//         price: 1799,
//         genre: "Sports",
//         platform: "PC",
//         stock: 11
//     },
//     {
//         gameName: "NBA 2K24",
//         developer: "2K Games",
//         price: 1799,
//         genre: "Sports",
//         platform: "PC",
//         stock: 13
//     },
//     {
//         gameName: "Minecraft",
//         developer: "Mojang Studios",
//         price: 1299,
//         genre: "Sandbox",
//         platform: "PC",
//         stock: 30
//     },
//     {
//         gameName: "Terraria",
//         developer: "Re-Logic",
//         price: 499,
//         genre: "Sandbox",
//         platform: "PC",
//         stock: 35
//     },
//     {
//         gameName: "Counter-Strike 2",
//         developer: "Valve",
//         price: 0,
//         genre: "FPS",
//         platform: "PC",
//         stock: 50
//     },
//     {
//         gameName: "Valorant",
//         developer: "Riot Games",
//         price: 0,
//         genre: "FPS",
//         platform: "PC",
//         stock: 45
//     },
//     {
//         gameName: "Apex Legends",
//         developer: "Electronic Arts",
//         price: 0,
//         genre: "FPS",
//         platform: "PC",
//         stock: 40
//     },
//     {
//         gameName: "Resident Evil 4",
//         developer: "Capcom",
//         price: 1499,
//         genre: "Horror",
//         platform: "PC",
//         stock: 12
//     }
// ]);

// console.log("Games inserted successfully");
        
        // const allGames = await games.find().toArray(); // used to display all games
        // console.log(allGames);

        // const allGames = await games.find({genre : "FPS"}).toArray(); // used to display all FPS games (filter the games)
        // console.log(allGames);

        // const allGames = await games.find({genre : "FPS", stock : 40}).toArray(); // used to display all FPS games (filter the games) - uses multipple filters (genre and stock)
        // console.log(allGames);
        
        // const allGames = await games.find({price : {$gt : 1999}}).toArray(); // used to display games whose price greater than 1999
        // console.log(allGames);

        // const allGames = await games.find({price : {$lt : 599}}).toArray(); // used to display games whose price lesser than 599
        // console.log(allGames);

        // const allGames = await games.find({price : {$gte : 1999}}).toArray(); // used to display games whose price greater than or equal to 1999
        // console.log(allGames);

        // const allGames = await games.find({price : {$lte : 599}}).toArray(); // used to display games whose price lesser than or equal to 599
        // console.log(allGames);

        // const allGames = await games.find({platform : {$ne : "PC"}}).toArray(); // used to display games whose platform is not PC
        // console.log(allGames);

        // const allGames = await games.find({price : {platform : ""}}).toArray(); // used to display games whose platform is not PC
        // console.log(allGames);
        
        // const allGames = await games.find({genre : {$in : ["RPG", "FPS"]}}).toArray(); // used to display all games with genre RPG and FPS 
        // console.log(allGames);

        // const allGames = await games.find({genre : {$nin : ["RPG", "FPS"]}}).toArray(); // used to display all games execpt the games with genre RPG and FPS 
        // console.log(allGames);
        
        // const allGames = await games.find({$and : [{price : {$gt : 1999}},{genre : "Action"}]}).toArray(); // used to display all games if all condition is true (and operator), price greater than 1999 and genre should be Action
        // console.log(allGames);

        // const allGames = await games.find({$or : [{price : {$gt : 1999}},{genre : "Action"}]}).toArray(); // used to display all games if one of the condition is true (or operator), price greater than 1999 or genre should be Action
        // console.log(allGames);

        // const allGames = await games.find({$nor : [{price : {$gt : 1999}},{genre : "Action"}]}).toArray(); // used to display all games // $nor - Returns documents where none of the given conditions are true.
        // console.log(allGames);
        
        // const allGames = await games.find({},{projection : {gameName : 1, price : 1, genre : 1}}).toArray(); // only show gameName, price, genre and _id
        // console.log(allGames);

        // const allGames = await games.find({},{projection : {gameName : 1, price : 1, genre : 1, _id : 0}}).toArray(); // only show gameName, price, genre, (hide _id)
        // console.log(allGames);
        
        // const allGames = await games.find({},{projection : {gameName : 0, price : 0, genre : 0, _id : 0}}).toArray(); // hide gameName, price, genre, _id and only show the remaining fields
        // console.log(allGames);
        
        // const allGames = await games.find().sort({price : 1}).toArray(); // sort games in ascending order with price
        // console.log(allGames);

        // const allGames = await games.find().sort({price : -1}).toArray(); // sort games in desending order with price
        // console.log(allGames);
        
        // const allGames = await games.find().limit(5).toArray(); // only show first 5 records in the collection
        // console.log(allGames);
        
        // const allGames = await games.find().skip(10).toArray(); // skip first 10 records and show the remaining
        // console.log(allGames);
        
        const allGames = await games.updateMany({price : 0},{set : {price : 1}});
        console.log(allGames);


} catch(error){
        console.log("Connection failed");
    } finally {
        console.log("Connection clossing.......");
        client.close();
    }
}

conn();