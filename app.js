document.querySelectorAll('button')[0].onclick = function() {
    var studentNames = [];
    document.getElementById("j").innerHTML = "Empty array: " + studentNames;
};
document.querySelectorAll('button')[1].onclick = function() {

var studentNames = new Array();
  document.getElementById("j").innerHTML = "Empty array using new keyword: " + studentNames;

};
document.querySelectorAll('button')[2].onclick = function() {


var fruits = ["Apple", "Banana", "Mango"];
  document.getElementById("j").innerHTML = "Fruits array: " + fruits;

}
document.querySelectorAll('button')[3].onclick = function() {

    var numbers = [10, 20, 30, 40];
      document.getElementById("j").innerHTML = "Numbers array: " + numbers;
}
document.querySelectorAll('button')[4].onclick = function() {

    var boolArray = [true, false, true];
      document.getElementById("j").innerHTML = "Boolean array: " + boolArray;
}
document.querySelectorAll('button')[5].onclick = function() {
    var boolArray = [true, false, true];
      document.getElementById("j").innerHTML = "Boolean array: " + boolArray;
}
document.querySelectorAll('button')[6].onclick = function() {
var mixedArray = ["Ali", 25, true, 3.5];
document.getElementById("j").innerHTML = "Mixed array: " + mixedArray;

}
document.querySelectorAll('button')[7].onclick = function() {
    var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil.", "PhD"];

document.getElementById("j").innerHTML = "<h3>Qualifications:</h3>";
for (var i = 0; i < qualifications.length; i++) {
  var nn= ((i + 1) + ") " + qualifications[i] + "<br>");
  document.getElementById("j").innerHTML += nn;
}
};

document.querySelectorAll('button')[8].onclick = function() {

var students = ["Ali", "Ahmed", "Sara"];
var scores = [420, 380, 450];
var totalMarks = 500;

for (var i = 0; i < students.length; i++) {
  var percentage = (scores[i] / totalMarks) * 100;
  document.getElementById("j").innerHTML += (
    "Score of " + students[i] + " is " + scores[i] +
    ". Percentage: " + percentage + "%<br>"
  );
}

};

document.querySelectorAll('button')[9].onclick = function() {

var colors = ["Red", "Green", "Blue"];
document.getElementById("j").innerHTML = colors + "<br>";

var addStart = prompt("Enter color to add at beginning:");
colors.unshift(addStart);
document.getElementById("j").innerHTML = colors + "<br>";


var addEnd = prompt("Enter color to add at end:");
colors.push(addEnd);
document.getElementById("j").innerHTML = colors + "<br>";


colors.unshift("Pink", "Purple");
document.getElementById("j").innerHTML = colors + "<br>";

colors.shift();
document.getElementById("j").innerHTML = colors + "<br>";


colors.pop();
document.getElementById("j").innerHTML = colors + "<br>";
var indexAdd = +prompt("Enter index to add color:");
var colorName = prompt("Enter color name:");
colors.splice(indexAdd, 0, colorName);
document.getElementById("j").innerHTML = colors + "<br>";
var indexDel = +prompt("Enter index to delete color(s):");
var delCount = +prompt("How many colors to delete?");
colors.splice(indexDel, delCount);
document.getElementById("j").innerHTML = colors + "<br>";


};

document.querySelectorAll('button')[10].onclick = function() {

var scores = [320, 230, 480, 120];
scores.sort(function(a, b) {
  return a - b;
});
document.getElementById("j").innerHTML = scores;

}

document.querySelectorAll('button')[11].onclick = function() {

var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(1, 4);

document.getElementById("j").innerHTML = "Selected Cities: " + selectedCities;

}

document.querySelectorAll('button')[12].onclick = function() {


var arr = ["This", "is", "my", "cat"];
var sentence = arr.join(" ");
document.getElementById("j").innerHTML = sentence;

}
document.querySelectorAll('button')[13].onclick = function() {
    var fifo = [];
fifo.push("Keyboard");
fifo.push("Mouse");
fifo.push("Printer");

document.getElementById("j").innerHTML = fifo.shift() + "<br>";
document.getElementById("j").innerHTML = fifo.shift() + "<br>";
document.getElementById("j").innerHTML = fifo.shift() + "<br>";
}
document.querySelectorAll('button')[14].onclick = function() {
    var lifo = [];
lifo.push("Keyboard");
lifo.push("Mouse");
lifo.push("Printer");

  document.getElementById("j").innerHTML =(lifo.pop() + "<br>");
  document.getElementById("j").innerHTML =(lifo.pop() + "<br>");
  document.getElementById("j").innerHTML =(lifo.pop() + "<br>");
  
}

document.querySelectorAll('button')[15].onclick = function() {
    var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.getElementById("j").innerHTML = "<select>";
for (var i = 0; i < phones.length; i++) {
  document.getElementById("j").innerHTML += "<option>" + phones[i] + "</option>";
}
document.getElementById("j").innerHTML += "</select>";
}





