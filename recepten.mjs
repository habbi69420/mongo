import { MongoClient } from 'mongodb';

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    const db = client.db('Recepten');
    const coll = db.collection('recepten');
    
    const data = await coll.find({}).toArray();
    console.log("--- RECEPTEN UIT DATABASE ---");
    console.log(JSON.stringify(data, null, 2));
  } finally {
    await client.close();
  }
}
run();