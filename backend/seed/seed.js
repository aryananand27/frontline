const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Company = require('../models/Company');

const companies = [
  { companyName: 'Reliance Industries', industry: 'Conglomerate', location: 'Mumbai', foundedIn: 1966, employeesCount: 389000 },
  { companyName: 'Tata Consultancy Services', industry: 'IT Services', location: 'Mumbai', foundedIn: 1968, employeesCount: 600000 },
  { companyName: 'Infosys', industry: 'IT Consulting', location: 'Bangalore', foundedIn: 1981, employeesCount: 259000 },
  { companyName: 'HDFC Bank', industry: 'Banking', location: 'Mumbai', foundedIn: 1994, employeesCount: 177000 },
  { companyName: 'Zomato', industry: 'Food Tech', location: 'Gurgaon', foundedIn: 2008, employeesCount: 5000 },
  { companyName: 'Swiggy', industry: 'Food Delivery', location: 'Bangalore', foundedIn: 2014, employeesCount: 6000 },
  { companyName: 'Ola Cabs', industry: 'Ride Hailing', location: 'Bangalore', foundedIn: 2010, employeesCount: 8000 },
  { companyName: 'Byju\'s', industry: 'EdTech', location: 'Bangalore', foundedIn: 2011, employeesCount: 15000 },
  { companyName: 'Paytm', industry: 'FinTech', location: 'Noida', foundedIn: 2010, employeesCount: 10000 },
  { companyName: 'Flipkart', industry: 'E-commerce', location: 'Bangalore', foundedIn: 2007, employeesCount: 22000 },
  { companyName: 'PhonePe', industry: 'Digital Payments', location: 'Bangalore', foundedIn: 2015, employeesCount: 3000 },
  { companyName: 'Meesho', industry: 'Social Commerce', location: 'Bangalore', foundedIn: 2015, employeesCount: 4000 },
  { companyName: 'Unacademy', industry: 'EdTech', location: 'Bangalore', foundedIn: 2015, employeesCount: 5000 },
  { companyName: 'CRED', industry: 'FinTech', location: 'Bangalore', foundedIn: 2018, employeesCount: 1500 },
  { companyName: 'Groww', industry: 'Investment Platform', location: 'Bangalore', foundedIn: 2016, employeesCount: 1000 },
  { companyName: 'Razorpay', industry: 'Payment Gateway', location: 'Bangalore', foundedIn: 2014, employeesCount: 2000 },
  { companyName: 'Dream11', industry: 'Fantasy Sports', location: 'Mumbai', foundedIn: 2008, employeesCount: 800 },
  { companyName: 'Nykaa', industry: 'Beauty E-commerce', location: 'Mumbai', foundedIn: 2012, employeesCount: 2000 },
  { companyName: 'Oyo Rooms', industry: 'Hospitality', location: 'Gurgaon', foundedIn: 2013, employeesCount: 10000 },
  { companyName: 'BigBasket', industry: 'Online Grocery', location: 'Bangalore', foundedIn: 2011, employeesCount: 8000 },
  { companyName: 'Lenskart', industry: 'Eyewear', location: 'Delhi', foundedIn: 2010, employeesCount: 3000 },
  { companyName: 'Boat', industry: 'Audio & Wearables', location: 'Delhi', foundedIn: 2016, employeesCount: 800 },
  { companyName: 'Mamaearth', industry: 'Personal Care', location: 'Gurgaon', foundedIn: 2016, employeesCount: 600 },
  { companyName: 'Cars24', industry: 'Used Cars', location: 'Gurgaon', foundedIn: 2015, employeesCount: 5000 },
  { companyName: 'Delhivery', industry: 'Logistics', location: 'Gurgaon', foundedIn: 2011, employeesCount: 25000 },
];

const seedDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Company.deleteMany({});
  await Company.insertMany(companies);
  console.log('25 Companies Seeded Successfully!');
  process.exit();
};

seedDB().catch(err => {
  console.error('Seed Failed:', err);
  process.exit(1);
});