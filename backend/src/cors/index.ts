import cors from 'cors';  // CORS প্যাকেজটি ইমপোর্ট করুন

const allowedOrigins = [
  'http://localhost:3000',  // ডেভেলপমেন্টে ফ্রন্টএন্ড URL
  'http://yourfrontenddomain.com',  // এখানে আপনার প্রকৃত ফ্রন্টএন্ড ডোমেইন দিন
];

const corsOptions = {
  origin: (origin: string | undefined, callback: Function) => {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      // যদি অরিজিন অনুমোদিত হয়, তবে রিকোয়েস্টটি অনুমতি দিন
      callback(null, true);
    } else {
      // যদি অরিজিন অনুমোদিত না হয়, তবে রিকোয়েস্টটি রিজেক্ট করুন
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],  // অনুমোদিত HTTP মেথডস
  allowedHeaders: ['Content-Type', 'Authorization'],  // অনুমোদিত হেডারস
  credentials: true,  // কুকিজ পাঠানোর অনুমতি
};

export default cors(corsOptions);  // CORS কনফিগারেশন এক্সপোর্ট করুন
