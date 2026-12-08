
// var firstname=[ "yasir","ali"];
// var lastname=["saqib","khan"];
// for(var i=0; i<firstname.length; i++){
//     for(var j=0; j<lastname.length; j++){
//         console.log(firstname[i] + " "+ lastname[j])
//     }
// }
// var city = prompt("enter your city name")
// city=city.toLocaleLowerCase();
// console.log(city);
// console.log(city.toUpperCase());
// if(city === "karachi"){
//     console.log("welcome to karachi")
// }


// var smit = "saylani"
// console.log("length:" +  smit.length);
// console.log( "first 4 chars :"  + smit.slice(0,5));
// console.log( "remaining:"+ smit.slice(3))


// var p = "i am a student of saylani"
// console.log(p.indexOf("student"));
// console.log(p.indexOf("it park"));
// if (p.indexOf("not found")===-1) {
//     console.log("not found")
// }


// var myname = "yasir"
// console.log("first char:" + " "+ myname.charAt(0));
// console.log("middle char :" + " "+ myname.charAt(2));
// console.log("last char:" + " "+ myname.charAt(myname.length-1))


// var city = "lahore"
// var newcity = city.replace("lahore","karachi");
// console.log("old: " +  city);
// console.log("new: " + newcity)


// var num1 = 4.6
// var num2 = 4.3
// var num3 = -2.5
// console.log("round :" + Math.round(num1));
// console.log("floor:" + Math.floor(num1));
// console.log("ceil:" + Math.ceil(num1));
// console.log("round:" + Math.round(num2));
// console.log("floor:" + Math.floor(num2));
// console.log("ciel: " + Math.ceil(num2));
// console.log("round:"+ Math.round(num3));
// console.log("floor:" + Math.floor(num3));
// console.log("ceil:" + Math.ceil(num3));

// var dice=Math.floor(Math.random() * 6)+ 1;
// console.log("dice roll:" + dice)


// var strnum = "50"
// var num = parseInt(strnum)
// console.log(strnum + 1)
// console.log(num + 1)
// console.log(typeof num)

// var strfloat = "3.28"
// var floatnum = parseFloat(strfloat);
// console.log("string + 1 :" + (strfloat+ 1));
// console.log(" float + 1 :" + (floatnum + 1));


// var price = 14.3466
// console.log("price:" + price.toFixed(2));
// console.log("type : " + typeof price.toFixed(2));








// var now = new Date();
// console.log("current date and time: " +now);
// console.log("day:" + now.getDate());
// console.log("month:" + (now.getMonth()+1));
// console.log("year:" + now.getFullYear());


// var now = new Date();
// var day = ["sunday", "monday","tuesday","wednesday","thursday","friday","suturday"];
// var month = ["January","February","March","April","May","June","July","August","September","October","November","December"]
// console.log("today is:" + day[now.getDay()])
// console.log( "month is :" + month[now.getMonth()])


// var mybirthday = new Date("2006-08-01");
// console.log( "Mybirthday :" + mybirthday);
// var futuredate = new Date (2027,0,1);
// console.log("future date:" +futuredate)


// var now = new Date ();
// console.log("currentyear :" + now);
// now.setFullYear(now.getFullYear()+ 10);
// console.log("after 10 year:" + now)
// now.setMonth(0)
// console.log("after set month to jan:" + now)



// var eventName = prompt("Event ka naam likho");
// var eventDateStr = prompt("Event ki date likho (YYYY-MM-DD)");
// var eventDate = new Date(eventDateStr);
// var today = new Date();
// var timeDiff = eventDate - today;
// var daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24)); 

// var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
// var dayName = days[eventDate.getDay()]; 

// console.log("Event: " + eventName);
// console.log("Date: " + eventDateStr);
// console.log("Day: " + dayName);
// console.log("Days Left: " + daysLeft);

// alert("Reminder: " + eventName + " is on " + dayName + ", " + eventDateStr + ". Only " + daysLeft + " days left!");



// function greetUser(name) {
//   console.log("Hello " + name + "! Welcome!");
// }

// greetUser("Yasir");
// greetUser("Ali");



// function addNumbers(a, b) {
//   return a + b;
// }

// var result = addNumbers(5, 3);
// console.log("Result: " + result);
// console.log("Direct: " + addNumbers(10, 20));



// var globalName = "Yasir - Global";

// function showNames() {
//   var localName = "Ali - Local";
//   console.log("Inside: " + globalName);
//   console.log("Inside: " + localName);
// }

// showNames();
// console.log("Outside: " + globalName);




// var day = prompt("Day likho: mon, tue, wed");

// switch(day) {
//   case "mon":
//     console.log("Monday - Class Day");
//     break;
//   case "tue":
//     console.log("Tuesday - Practice Day");
//     break;
//   case "wed":
//     console.log("Wednesday - Test Day");
//     break;
//   default:
//     console.log("Holiday / Unknown Day");
// }


function getDayMessage(day) {
  switch(day) {
    case "mon":
      return "Monday - New Week, New Energy!";
    case "fri":
      return "Friday - Jumma Mubarak!";
    case "sun":
      return "Sunday - Rest Day!";
    default:
      return "Normal Day - Keep Coding!";
  }
}

console.log(getDayMessage("fri"));
console.log(getDayMessage("mon"));
console.log(getDayMessage("xyz"));

