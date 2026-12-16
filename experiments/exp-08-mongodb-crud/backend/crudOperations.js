const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

require('dotenv').config();
const { MongoClient } = require('mongodb');

const client = new MongoClient(process.env.MONGO_URI);

async function runCRUD() {
  try {
    await client.connect();
    console.log('Connected to MongoDB Atlas!');

    const db = client.db('studentDB');
    const students = db.collection('students');

    // Clean slate so re-running doesn't duplicate records
    await students.deleteMany({});

    // 1. Insert 5 student records
    const insertResult = await students.insertMany([
      { name: 'Amit', age: 19, course: 'B.Tech CSE' },
      { name: 'Riya', age: 21, course: 'B.Tech IT' },
      { name: 'Rahul', age: 22, course: 'B.Tech ECE' },
      { name: 'Sneha', age: 20, course: 'B.Tech CSE' },
      { name: 'Kabir', age: 23, course: 'B.Tech AI' }
    ]);
    console.log(`1. Inserted ${insertResult.insertedCount} student records.`);

    // 2. Find all students older than 20
    const olderStudents = await students.find({ age: { $gt: 20 } }).toArray();
    console.log('2. Students older than 20:', olderStudents);

    // 3. Update a student's age using $set
    await students.updateOne({ name: 'Amit' }, { $set: { age: 20 } });
    console.log("3. Updated Amit's age to 20 using $set.");

    // 4. Delete one student
    await students.deleteOne({ name: 'Kabir' });
    console.log('4. Deleted Kabir from students collection.');

    // Show final remaining students
    const remaining = await students.find().toArray();
    console.log('Final students in DB:', remaining);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.close();
  }
}

runCRUD();