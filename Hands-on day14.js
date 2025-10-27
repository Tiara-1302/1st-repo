// Changing of arrays
var fruits=["apple","banana","mango"];
console.log(fruits[0]);
fruits[1]="orange";
console.log(fruits);



//Creating an empty array
var colors=[]
colors.push('red','blue');
console.log(colors);



//Important Array Methods
var nums=[2,4,6,8];
nums.push(10); //add a new array to the end
nums.pop(); //remove the last array
nums.unshift(0); //add a new array to the first
nums.shift(); //remove array from the first
console.log(nums);


//nested array
var teams=[
['Tiara','Tola'],
['Femi','Faith,],
['Zee','Zion']
];

console.log(teams[0][1]);
teams[2][0]="Zara";
console.log(teams);
