// objects and arrays
//Task 1: Access Employee Information
const company = {
name: "Tech Solutions",
employees: {
emp1: { name: "Ali", role: "Developer", salary: 80000 },
emp2: { name: "Sara", role: "Designer", salary: 70000 }
}
};

//logging Ali's role:
console.log("t1. Ali's role : " + company.employees.emp1.role);
//logging Sara's salary:
console.log("t1. Sara's salary : " + company.employees.emp2.salary);

// Task 2: Update Object Property
const product = {
id: 101,
name: "Headphones",
price: 3500
};

//updating price to 4000
product.price = 4000;
//consoling price
console.log("t2. product price : " + product.price);

// Task 3: Object with Array

const student = {
name: "Ahmed",
age: 20,
subjects: ["Math", "Physics", "Computer"]
};

 // logging all subjects
 console.log("t3. all subjects : " + student.subjects);
 // logging second subject
 console.log("t3. second subject : " + student.subjects[1]);


// Task 4: Array of Objects

const students = [
{ name: "Ayesha", marks: 85 },
{ name: "Bilal", marks: 78 },
{ name: "Hina", marks: 92 }
];

// Log the name of the first student
console.log("t4. Name of the first student : " + students[0].name);
// Log the marks of the last student
console.log("t4. Name of the first student : " + students[(students.length-1)].marks);


//Task 5: Nested Object (Real-World Example)
const user = {
username: "user123",
profile: {
email: "user@mail.com",
address: {
city: "Karachi",
zip: "75000"
}
}
};

//  Logging user’s email
console.log("t5. user’s email : " + user.profile.email);

//  Logging city name
console.log("t5. user’s city Name: " + user.profile.address.city);


//Task 6: Modify Nested Object Value
const order = {
orderId: 555,
delivery: {
status: "Pending",
days: 5
}
};
// Changing status to "Delivered"
order.delivery.status = "Delivered";
// Logging updated order object
console.log("t6. updated order object : " );
console.log(order);

//Task 7: Object with Array of Objects

const cart = {
items: [
{ name: "Shirt", price: 2000 },
{ name: "Shoes", price: 5000 }
]
};
// Logging price of Shoes
console.log("t7. price of shoes : " + cart.items[1].price);

// Changing Shirt price to 2200
cart.items[0].price = 2200;
//  Logging updated items array
console.log("t7. updated items array : ");
console.log(cart.items);

 
// Task 8: Add New Property
const mobile = {
brand: "Samsung",
model: "S21"
};

// Adding a new property price
mobile.price = null;
// Logging the complete object
console.log("t8. updated mobile object : ");
console.log( mobile);

//Task 9: Loop Through Object Properties
const car = {
brand: "Toyota",
model: "Corolla",
year: 2022
};

//  Using a loop to log all keys :
console.log("t9. all car object keys:");
for (key in car){
    console.log(key);
    
}

//  Using a loop to log all values:
console.log("t9. all car object values:");
for (key in car){
    console.log(car[key]);
    
}

//Task 10: Mini Real-World Object
const menuItem = {
name: "Burger",
price: 450,
available: true
};
// Logging item name and price
console.log("t10. Item name : " + menuItem.name);
console.log("t10. Item price : " + menuItem.price);

// Change availability to false
menuItem.available = false;
// Log updated object
console.log("t10. updated menuItem object : ");
console.log(menuItem);


