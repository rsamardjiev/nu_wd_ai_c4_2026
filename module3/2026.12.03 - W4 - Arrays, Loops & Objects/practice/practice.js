{
  //   function greet(name) {
  //     console.log(`Hello ${name}`);
  //   }
  //   greet("Riste"); // Hello Riste
  //   greet("Ana"); // Hello Ana
  //   greet(1); // Hello 1
  //   greet(); // Hello undefined
}

{
  // const arr = [1, 2, 3, true, false, "Riste"];
  // console.log(arr.length); // 6
  // console.log(arr[2]); // 3
  // arr[5] = "Samardjiev";
  // console.log(arr);
}

{
  //   const cities = ["Skopje", "Ohrid", "Bitola"];
  //   const index = Math.floor(Math.random() * cities.length);
  //   console.log(cities[index]); // a random city
}

// Workshop 4 — Practice
{
  // // PRACTICE 1 — Arrays (5 min)
  // const songs = ["Song A", "Song B", "Song C", "Song D"];
  // // a) Log the first song and the last song (use length for the last one).
  // console.log(songs[0]); // Song A
  // console.log(songs.at(0)); // Song A
  // console.log(songs[songs.length - 1]); // Song D
  // console.log(songs.at(-1)); // Song D
  // console.log(songs.at(-2)); // Song C
  // // b) Add "Song E" to the end. Remove the last song again.
  // songs.push("Song E");
  // console.log(songs);
  // // c) Change "Song B" to "My favourite song". Log the array and its length.
  // songs[1] = "My favourite song";
  // console.log(songs);
}

{
  // // PRACTICE 2 — Loops (7 min)
  // const temps = [12, 18, 21, 9, 16, 24, 14];
  // // a) Log every temperature with for...of.
  // for (const t of temps) {
  //   console.log(`${t}C`);
  // }
  // // b) Add them all up and log the total.
  // let sum = 0;
  // let warmerThan15 = 0;
  // let max = temps[0];
  // for (let idx = 0; idx < temps.length; idx++) {
  //   console.log(`idx: ${idx}`);
  //   console.log(`value: ${temps[idx]}`);
  //   // sum
  //   sum = sum + temps[idx];
  //   // c) Count how many days are warmer than 15.
  //   if (temps[idx] > 15) {
  //     warmerThan15++;
  //     // warmerThan15 += 1;
  //   }
  //   // d) Find the highest temperature (start with let max = temps[0]).
  //   if (temps[idx] > max) {
  //     max = temps[idx];
  //   }
  // }
  // console.log(`Sum is ${sum}`);
  // console.log(`Warmer Than 15 are ${warmerThan15} days`);
  // console.log(`Max temp is ${max}C`);
}

{
  // const obj = {
  //   name: "Riste",
  //   age: 39,
  //   address: {
  //     street: "Prashka",
  //     no: 11,
  //   },
  //   hobbies: ["teaching", "coding", "parenting"],
  //   sayHi: function () {
  //     console.log("Hi");
  //   },
  // };
  // console.log(obj.name);
  // console.log(obj.address.street);
  // console.log(obj.hobbies[1]);
  // obj.sayHi();
}

{
  // // PRACTICE 3 — Objects (5 min)
  // // a) Create an object "student" with name, age and favouriteSubject. Log the name.
  // const student = {
  //   name: "Dimitar",
  //   age: 16,
  //   favouriteSubject: "Golem odmor",
  // };
  // console.log(student.name);
  // console.log(student.Name); // undefined
  // student.gender = "male";
  // student.gendeR = "male";
  // student.age = 17;
  // console.log(student);
  // const property = "name";
  // console.log(student["name"]);
  // console.log(student["age"]);
  // console.log(student[property]);
  // // b) Change the age. Add a new property "school".
  // student.school = "J.B.";
  // console.log(student);
  // // c) Create an array of 3 objects { title, artist } for your favourite songs.
  // //    Loop over it and log "title — artist" with a template literal.
  // const songs = [
  //   { title: "Scar tissue", artist: "RHCP" },
  //   { title: "Dani California", artist: "RCHP" },
  //   { title: "Shalala", artist: "Od tie" },
  // ];
  // for (const s of songs) {
  //   console.log(`${s.title} — ${s.artist}`);
  // }
}

// PRACTICE 4 — Show it on the page (5 min)
// Show every song from the songs array as an <li> in #playlist
// (clear → loop → createElement → textContent → append).

{
  const songs = [
    { title: "Scar tissue", artist: "RHCP" },
    { title: "Dani California", artist: "RCHP" },
    { title: "Shalala", artist: "Od tie" },
  ];

  const ul = document.getElementById("playlist");

  for (const song of songs) {
    const newLi = document.createElement("li");
    newLi.textContent = `${song.title} - ${song.artist}`;
    ul.appendChild(newLi);
  }
}
