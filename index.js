const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const app = express();
require("dotenv").config();
const port = process.env.PORT || 5000;

// middle ware
app.use(
  cors({
    origin: "http://localhost:5173/",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// MondoDb Connection
const uri = `mongodb+srv://${process.env.USER}:${process.env.PASS}@cluster0.nfpubcd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    // Create DataBase
    const jobDatabase = client.db("jobDB").collection("jobs");

    //Post for JWT
    app.post("/jwt", async (req, res) => {
      const user = req.body;
      console.log(user)
      const token = jwt.sign(user, process.env.JWT_TOKEN, { expiresIn: "1h" });
      console.log(token)
      // res.send({ token });
      res.cookie("myToken", token, {
          httpOnly: true,
          secure: true, // true in production
           // or 'none' if you host frontend and backend separately
        })
        .send({ success: true });
    });
    // Get method
    app.post("/jobs", async (req, res) => {
      const posts = req.body;
      // console.log(post)
      const result = await jobDatabase.insertOne(posts);
      res.send(result);
    });
    //Get Method
    app.get("/jobs", async (req, res) => {
      const cursor = jobDatabase.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    // New Job Add
    // app.post('/jobs', async(req,res)=>{
    //   const body = req.body;
    //   const result = await jobDatabase.findOne(body);
    //   res.send(result)
    // })
    app.get("/jobs", async (req, res) => {
      const cursor = jobDatabase.find();
      const result = await cursor.toArray();
    });

    //Get For View Details
    app.get("/jobs/:id", async (req, res) => {
      const id = req.params.id;
      const quary = { _id: new ObjectId(id) };
      const result = await jobDatabase.findOne(quary);
      res.send(result);
    });

    // Create DataBase for apply
    const applyDatabase = client.db("applyDB").collection("apply");
    // Post
    app.post("/apply", async (req, res) => {
      const body = req.body;
      const result = await applyDatabase.insertOne(body);
      res.send(result);
    });
    // get for my application
    app.get("/applycard", async (req, res) => {
      const email = req.query.email;
      const quary = { Applicant_email: email };
      console.log("my cokkies: ", req.cookies);
      const result = await applyDatabase.find(quary).toArray();
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
