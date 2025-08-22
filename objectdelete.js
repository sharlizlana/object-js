const details = {
    name: 'Alex',
    age: 30,
    country: 'Canada'
};

console.log('Original Object:', details);
delete details.age;
console.log('Object after deleting age key:', details);