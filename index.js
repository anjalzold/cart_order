// camelize("background-color") == 'backgroundColor';
// camelize("list-style-image") == 'listStyleImage';
// camelize("-webkit-transition") == 'WebkitTransition';

// function camelize(style){

//     let color = style.split("-").map(arr=>{return arr.charAt(0).toUpperCase() + arr.slice(1)})
//     let firstLetter = color[0];
//     let letter = firstLetter.toLowerCase();
//     console.log(letter)
//     color.shift()
//     color.unshift(letter)
//     console.log(color)
     

//     console.log(color.join(""))
    
// }




// let arr = [5, 3, 8, 1];

// let filterRange = (arr,a,b)=>{
//     return arr.filter(arr=>arr>=a && arr<=b)
// }
// let filtered = filterRange(arr, 1, 4);

// alert( filtered ); // 3,1 (matching values)

// alert( arr ); // 5,3,8,1 (not modified)




// let filterRangeInPlace = (arr,a,b)=> arr.filter(array=> array>=a && array<=b)

// let arr = [5, 3, 8, 1];

// filterRangeInPlace(arr, 1, 4); // removed the numbers except from 1 to 4

// // console.log(filterRangeInPlace(arr,1,4))
// alert( arr ); // [3, 1]


// let arr = [5, 2, 1, -10, 8];

// arr.sort((a,b)=>b-a)

// console.log(arr)

// let copySorted = (arr)=>{
//  return arr.slice().sort()
// }
// let arr = ["HTML", "JavaScript", "CSS"];

// let sorted = copySorted(arr);

// alert( sorted ); // CSS, HTML, JavaScript
// alert( arr ); // HTML, JavaScript, CSS (no changes)


// let shuffle = (arr)=>{
//    return Math.floor(Math.random()*3) +1
// }

// let arr = [1, 2, 3];

// shuffle(arr);

// // arr = [3, 2, 1]

// shuffle(arr);
// // arr = [2, 1, 3]

// shuffle(arr);
// // arr = [3, 1, 2]
// // ...


function filterRangeInPlace(arr,a,b){
   arr.filter(item=>item[])


}

let arr = [5, 3, 8, 1];

filterRangeInPlace(arr, 1, 4); // removed the numbers except from 1 to 4

alert( arr ); // [3, 1]