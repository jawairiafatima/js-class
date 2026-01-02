var country = prompt("enter your country name :");
if (country == "pakistan") {
    var course = prompt("enter your course");
    if (course == "WMA") {
        var age = prompt("enter your age in numbers");
        if (age >= 15) {
            var education = prompt("enter your education in numbers");
            if (education >= 12) {
                console.log("you are selected");
            } else {
                console.log("sorry!you are not selected");
            }
        } else {
            console.log("This course is not available in less then 15 age");
        }
    } else {
        console.log("GD!This course is not available");
    }
} else {
    console.log("This course is not available in out side country");
}



var fruits = ["banana","apple","mango","graps","strawberry","papaya","pomigranits","orange"]
console.log(fruits[5]);









;
