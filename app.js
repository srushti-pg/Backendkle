//we build server
const express = require("express");
const cors = require("cors");
const app = express();
const port = 2000;
let secretkey = "srushtisecret1234";
const { rateLimit } = require("express-rate-limit");

const mongoose = require("mongoose");

//sste 2 establish a connection
//connection string
async function connection() {
  await mongoose.connect(
    "mongodb+srv://srushti_guddad:Srushti1234@cluster0.ndelbaf.mongodb.net/klebackendS"
  );
}
//step 3 create schemaS
let productschema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
});

//step 4 create model
const productsmodel = mongoose.model("products", productschema);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 3, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
  standardHeaders: "draft-8", // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
  ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
  // store: ... , // Redis, Memcached, etc. See below.
});

//middleware
app.use(cors());

app.use(limiter);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.post("/products", async (req, res) => {
  try {
    const { title, price, image } = req.body;
    await productsmodel.create({ title, price, image });
    res.status(201).json({ msg: "products are added successfully" });
  } catch (error) {
    res.json({
      msg: error.message,
    });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await productsmodel.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      msg: error.message,
    });
  }
});

app.put("/products", async (req, res) => {
  try {
    const { price } = req.body;

    const updatedProduct = await productsmodel.findByIdAndUpdate(
      req.params.id,
      { price },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      msg: "Product updated successfully",
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

//design an api where seller send the product (data) now

app.listen(port, async () => {
  console.log(`server is running on ${port}`);
  connection();
  console.log("DB CONNECTED");
});
app.post("/register", async (req, res) => {
  try {
    const { email, username, password } = req.body;
    let users = await finalusers.findOne({ email });
    if (users) return res.json("msg already exists");
    let hashhedpassword = await bcrypt.hash(password, 10);
    finalusers.create({ email, username, password: hashhedpassword });
    res.status(201).json({ msg: "registration succesful" });
  } catch (error) {
    res.json({ msg: error.message });
  }
});
app.post("/register", async (req, res) => {
  res.json({ msg: error.message });
});
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    let users = await finalusers.findone({ users });
    if (!users) return res.json("invalid credeentials");
    let checkpasswords = await bcrypt.comppare(password, users.password);
    if (!checkpasswords)
      return res.json({ msg: "email or password is incorrect" });
    let payload = { email: email };
    let token = await JsonWebTokenError.sign(payloadsecretly, {
      expiresIn: "1hr",
    });
    res.json({ msg: "login succesful", token });
  } catch (error) {
    res.json();
  }
});
