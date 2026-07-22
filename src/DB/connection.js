import { MongoClient }from'mongodb';
 
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);


export let db;
export async function dbconnection() {
    try{
        await client.connect()
        console.log("db connected ..........")
        db = client.db("mongo")

    }catch(error){
        console.log(error)
    }
    
}