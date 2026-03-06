const express = require("express");// This is the library and cannot be used directly
const app = express();// We will create the object of that library to implemnet functions
const PORT = 3000;

app.use(express.json());

let cards = [
    {id: 1,suit:"hearts", value:"ace",collection:"starter"},
    {id: 2,suit:"spades", value:"king",collection:"royal"},
];

app.get("/api/cards",(req, res) => {
    const {collection} = req.query;
    if(collection){
        const filtered = cards.filter(
            c => c.collection.toLowerCase() === collection.toLowerCase(),
        );
        return res.staatus(200).json(filtered);
    }
    res.status(200).json(cards);
});