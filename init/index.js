const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");

async function main() {
  // Recommendation: Use process.env.ATLAS_URL instead of hardcoding credentials
  const dbUrl = process.env.ATLAS_URL || 'mongodb+srv://nikhil9721new_db_user:mohine9721nikhil@data1.jegocy2.mongodb.net/hotel?retryWrites=true&w=majority';
  await mongoose.connect(dbUrl);
}

main()
  .then(() => {
    console.log("Connected to DB successfully");
  })
  .catch((err) => console.log("DB Connection Error:", err));

const initDB=async()=>{
  await Listing.deleteMany({});
   initData.data=initData.data.map((obj)=>({...obj,owner:"6b17b2b3e1e0f88423c6de96",
                           }));
  await Listing.insertMany(initData.data);
  console.log("data was initiaziled");
};

initDB();