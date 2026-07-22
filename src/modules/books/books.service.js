import { json } from "body-parser";
import {db} from "../../DB/connection.js";
import { bsonType } from "bson";

export const createBook= async(req , res)=>{
    try{
        db.createCollection('books',{
            validator:{
                $jsonSchema:{
                    bsonType:"object",
                    required:["title"],
                    properties:{
                        title:{
                            bsonType:"string",
                            minLength:1
                        }

                    }

                }
            }

        })
        res.status(201).json({ ok: 1 });

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 

export const createAuthor= async(req , res)=>{
    try{

        const result = await db.collection("authors").insertOne(req.body)

        
        res.status(201).json({  
            acknowledged:result.acknowledged,
            insertedId: result.insertedId
         });

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

}

export const createCapped= async(req , res)=>{
    try{

        await db.createCollection("logs",{
            capped: true ,
            size : 1024*1024

        }) 

        
        res.status(201).json({ ok : 1});

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 

export const createIndex= async(req , res)=>{
    try{

        const index =await db.collection("books").createIndex({ title : 1})

        
        res.status(201).json({ index});

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 
export const insertBook= async(req , res)=>{
    try{

        const book =await db.collection("books").insertOne(req.body)

        
        res.status(201).json({
            acknowledged : book.acknowledged,
            insertedId : book.insertedId
        });

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 
export const insertBooks= async(req , res)=>{
    try{

        const books =await db.collection("books").insertMany(req.body)

        
        res.status(201).json({
            acknowledged : books.acknowledged,
            insertedIds : books.insertedIds
        });

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 
export const insertLog= async(req , res)=>{
    try{

        const log =await db.collection("logs").insertOne(req.body)

        
        res.status(201).json({
            acknowledged : log.acknowledged,
            insertedId : log.insertedId
        });

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 

export const updateBook= async(req , res)=>{
    try{


        const founded = await db.collection("books").find({
            title: req.body.title
        }).toArray()

        if(founded.length == 0){
            return res.status(404).json({
            message : "book not found"
        });

        }

        const book =await db.collection("books").updateOne(
            {title:req.body.title}
            ,
            { $set:{year :req.body.year}}
        )

        
        return res.status(201).json({
            acknowledged : book.acknowledged,
            matchedCount : book.matchedCount,
            modifiedCount: book.modifiedCount
        });

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 

export const getBook= async(req , res)=>{
    try{

        const {title} = req.query


        const founded = await db.collection("books").findOne({
            title: title
        })

        if(!founded){
            return res.status(404).json({
            message : "book not found"
        });

        }

         
        return res.status(201).json(founded);

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 
export const getBooksWithYear= async(req , res)=>{
    try{

        const {from , to } = req.query


        const founded = await db.collection("books").find({
            year:{
                $gte:Number(from),
                $lte:Number(to)
            }
        }).toArray()

        if(founded.length==0){
            return res.status(404).json({
            message : "no books found"
        });

        }

         
        return res.status(201).json(founded);

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 
export const  getBooksWithGenre = async(req , res)=>{
    try{

        const {genre } = req.query


        const founded = await db.collection("books").find({
            genres:genre
        }).toArray()

        if(founded.length==0){
            return res.status(404).json({
            message : "no books found"
        });

        }

         
        return res.status(201).json(founded);

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 

export const  getBooksWithSkip = async(req , res)=>{
    try{
 
        const books = await db.collection("books").find({}).sort({year:-1}).limit(3).skip(2).toArray()
            

         
        return res.status(201).json(books);

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

}

export const getBooksWithIntYear= async(req , res)=>{
    try{

        const founded = await db.collection("books").find({
            year:{
                $type: "int"
            }
        }).toArray()

        if(founded.length==0){
            return res.status(404).json({
            message : "no books found"
        });

        }

         
        return res.status(201).json(founded);

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

}

export const  getBooksWithoutGenres = async(req , res)=>{
    try{

        const {genre } = req.query


        const founded = await db.collection("books").find({
            genres:{$ne : genre}
        }).toArray()

        if(founded.length==0){
            return res.status(404).json({
            message : "no books found"
        });

        }

         
        return res.status(201).json(founded);

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 
export const   getBooksAgg = async(req , res)=>{
    try{

        const books = await db.collection("books").aggregate([
            {$match:{year: {$gt:req.body.year}}},
            {$sort:{year:-1}}

        ]).toArray()

          if(books.length==0){
            return res.status(404).json({
            message : "no books found"
        });

        }
        return res.status(201).json(books);

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 
export const   getBooksAgg2 = async(req , res)=>{
    try{

        const books = await db.collection("books").aggregate([
            {$match:{year: {$gt:req.body.year}}},
            {$sort:{year:-1}},
            {$project:{
                _id:0,
                title:1,
                author:1,
                year:1,
                
            }}

        ]).toArray()

          if(books.length==0){
            return res.status(404).json({
            message : "no books found"
        });

        }
        return res.status(201).json(books);

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

} 

export const   getBooksAgg3 = async(req , res)=>{
    try{

        const books = await db.collection("books").aggregate([
            {
                $unwind:"$genres",
            },
            {
                $project:{
                    _id:0,
                    title:1,
                    genres:1
                },
            }
        ]).toArray()

          if(books.length==0){
            return res.status(404).json({
            message : "no books found"
        });

        }
        return res.status(201).json(books);

    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }

}
 
export const getBooksAgg4 = async (req, res) => {
  try {
    const logs = await db.collection("logs").aggregate([
      {
        $lookup: {
          from: "books",      
          localField: "book_id",   
          foreignField: "_id",     
          as: "book_details"
        }
      },
       
      {
        $project: {
          _id: 0,
          action: 1,
          "book_details.title": 1,
          "book_details.author": 1,
          "book_details.year": 1
        }
      }
    ]).toArray();

    if (logs.length === 0) {
      return res.status(404).json({
        message: "No logs found"
      });
    }

    return res.status(200).json(logs);

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
};