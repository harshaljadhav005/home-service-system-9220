const mongoose = require('mongoose');
require('dotenv').config();

const serviceSchema = new mongoose.Schema({
  name: String,
  description: String,
  category: String,
  price: Number,
  duration: String,
  image: String,
  isActive: Boolean
}, { timestamps: true });

const Service = mongoose.model('Service', serviceSchema);

const sampleServices = [
  {
    name: "Plumbing Service",
    description: "Professional plumbing services for leaks, installations, and repairs",
    category: "Plumbing",
    price: 500,
    duration: "1-2 hours",
    isActive: true
  },
  {
    name: "Electrical Repair",
    description: "Expert electrical repair, wiring, and maintenance services",
    category: "Electrical",
    price: 600,
    duration: "1-2 hours",
    isActive: true
  },
  {
    name: "House Cleaning",
    description: "Complete house cleaning service including all rooms",
    category: "Cleaning",
    price: 800,
    duration: "2-3 hours",
    isActive: true
  },
  {
    name: "AC Repair & Service",
    description: "Air conditioning repair, maintenance, and gas refilling",
    category: "AC Service",
    price: 700,
    duration: "1-2 hours",
    isActive: true
  },
  {
    name: "Carpentry Work",
    description: "Professional carpentry services for furniture and repairs",
    category: "Carpentry",
    price: 900,
    duration: "2-4 hours",
    isActive: true
  },
  {
    name: "Painting Service",
    description: "Interior and exterior painting services",
    category: "Painting",
    price: 1200,
    duration: "4-6 hours",
    isActive: true
  },
  {
    name: "Pest Control",
    description: "Complete pest control and fumigation services",
    category: "Pest Control",
    price: 1000,
    duration: "2-3 hours",
    isActive: true
  },
  {
    name: "Appliance Repair",
    description: "Repair services for washing machines, refrigerators, and more",
    category: "Appliance",
    price: 650,
    duration: "1-2 hours",
    isActive: true
  }
];

async function addServices() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing services
    await Service.deleteMany({});
    console.log('Cleared existing services');

    // Add new services
    await Service.insertMany(sampleServices);
    console.log(`Added ${sampleServices.length} services successfully!`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

addServices();
