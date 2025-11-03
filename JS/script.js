

// const btnHapines = document.getElementById("btn-hapines");
// const btnSednes = document.getElementById("btn-sednes");
// const img = document.querySelector(".img");

// btnHapines.addEventListener("click", function() {
//     img.style.display = "inline";
//     btnHapines.disabled = true;   
//     btnSednes.disabled = false;   
// });

// btnSednes.addEventListener("click", function() {
//     img.style.display = "none";
//     btnHapines.disabled = false;  
//     btnSednes.disabled = true;    
// });



// const users = [
//     { name: "Bohdan", age: 18, male: "male" },
//     { name: "Anna", age: 23, male: "female" },
//     { name: "Oleh", age: 20, male: "male" },
//     { name: "Maria", age: 19, male: "female" },
//     { name: "Andrii", age: 25, male: "male" },
//     { name: "Iryna", age: 17, male: "female" },
//     { name: "Dmytro", age: 22, male: "male" },
//     { name: "Olena", age: 16, male: "female" },
//     { name: "Taras", age: 27, male: "male" },
//     { name: "Kateryna", age: 15, male: "female" }
// ];

// for (let item of users) {
//     console.log(item.name);
// }
// const count = {
//     men: 0,
//     women: 0
// }


// users.forEach(function(item) {
//     if (item.male === 'male') {
//         count.men += 1;
//     }
//     else{
//         count.women += 1;
//     }
// });

// console.log(count);


// const res = users.filter(function(item) {
//     return item.age >= 18;
// });

// console.log(res);   


// const res = users.map(function(item) {
//     return item.male === 'male' ? "Mr. " + item.name : "Ms. " + item.name ;
// });

// console.log(res);   


//foreach, filter, map, find, reduce



// const res = users.reduce(function(acc, curent) {
//     return acc + curent.age;
// }, 0);

// console.log(res);




// const res = users.find(function(item) {
//     return item.name === "Olena";
// });


// console.log(res);



// const res = () => (console.log("hello"));

// console.log(res());


// const res = (name) => {
//     console.log("hello " + name);
// };

// console.log(res("Bohdan"));

// const res = (a, b) => a + b; 

// console.log(res(2, 4));


// const res = users.filter(item => item.age >= 18);

// console.log(res);




/////////////////////////////////////////
//task 2

// const btn = document.querySelector(".todo_list button")
// const input = document.querySelector(".todo_list input")
// const list = document.querySelector(".list_todo")



// btn.addEventListener("click", () => {
//     const li = document.createElement("li");
//     li.className = "item_todo";
//     li.innerText = input.value;
//     const deleteBtn = document.createElement("button");
//     deleteBtn.innerText = "Delete";
//     li.appendChild(deleteBtn);
//     list.appendChild(li);
//     input.value = "";
    
//     deleteBtn.addEventListener("click", () => {
//         list.removeChild(li);
//     })
// })


//////////////////////////////////////////////////


// const groupA =[
//     "FC Barcelona",
//     "FC Real Madrid",
//     "FC Atletico Madrid",
//     "FC Sevilla",
//     "FC Villarreal",
//     "FC Real Betis",
//     "FC Athletic Bilbao",
// ]


// function showTeams(teams) {
//     return teams.map((item) => item.split(" ")[1]);
// }


// console.log(showTeams(groupA));
// console.log(groupA);














