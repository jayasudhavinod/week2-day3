//Use push() to add elements into an array

let nam =['win','run','23', ,]
    nam.push('webkit')
    console.log(nam)

//Use pop() to remove the last element
 let name = ['web','service','kit','','shine']
 name.pop()
 console.log(name)

// Use shift() to remove the first element
let names = ['web','service','kit','','shine']
names.shift()
console.log(names)

// Use unshift() to add an element at the beginning
let naming = ['web','service','kit','','shine']
naming.unshift('chrome')
console.log(naming)


// Use includes() to check whether an element exists
let namelit = ['web','service','kit','','shine']
let search = namelit.includes("kit")
console.log(search)

 // using if 
let lines = ['web','service','kit','','shine'];
let searching = "kit";
if (lines.includes(searching)) {
    console.log("Exists:", searching);
} else {
    console.log("Not found");
}


// Use indexOf() to find the position of an element
let pointing =['win','run','23', ,]
let position = pointing.indexOf('23')
console.log("index position is :" + position)

// Use join() to convert array into string
let list = ['web','service','kit','','shine']
let joined = list.join(", ");
console.log("Joined string:", joined);

// Use reverse() to reverse the array
let fullname = ['vijay','kumar']
fullname.reverse()
console.log(fullname)

// Use sort() to sort the array
let sequence = ['rat','3','7','10','cat',null]
sequence.sort()
console.log(sequence)
