import express from 'express';
import cors from 'cors';  // CORS কনফিগারেশন ইমপোর্ট করুন
import bodyParser from 'body-parser';

const app = express();
const port = process.env.PORT || 5000;

// CORS মিডলওয়্যার অ্যাপ্লাই করুন
app.use(cors);  // এই লাইনে CORS কনফিগারেশন অ্যাপ্লাই করা হচ্ছে

// JSON রিকোয়েস্ট পার্স করার জন্য
app.use(bodyParser.json());

// একটি উদাহরণ রুট
app.get('/api/dashboard/home', (req, res) => {
  const dashboardData = {
    totalUsers: 100,  // উদাহরণ ডেটা
    totalTransactions: 250,  // উদাহরণ ডেটা
  };
  res.json(dashboardData);
});

// সার্ভার শুরু করুন
app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
