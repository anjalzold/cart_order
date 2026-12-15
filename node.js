// // const deliveryFee = (total) => {
// //     if (total >= 1000) {
// //       return 0;
// //     } else if (total >= 300) {
// //       return 50;
// //     } else {
// //       return 100;
// //     }
// //   };
  
// //   console.log(deliveryFee(500)); // 50
// //   console.log(deliveryFee(250)); // 100
// //   deliveryFee(1000)
// // deliveryFee(300)
// // deliveryFee(299)


// // const menu = [
// //     { id: 1, name: "Latte", price: 200, category: "coffee", sizes: ["S", "M", "L"] },
// //     { id: 2, name: "Tea", price: 100, category: "tea", sizes: ["M"] },
// //     { id: 3, name: "Brownie", price: 150, category: "dessert", sizes: [] },
// //   ];
  
// //   console.log(menu[0].name);       // "Latte"
// //   console.log(menu[0].sizes[1]);   // "M"
// //   console.log(menu[1].sizes.length); // 1

// //   const findItem = (menu,id)=>{
// //     const itemMenu = menu.find(menuItem => menuItem.id == id)
// //         if(itemMenu){
// //         return itemMenu;
// //         }
// //         else{
// //             return "Not Found"

// //         }
// //     }
// //     console.log(findItem(menu, 2)); // { id: 2, name: "Tea", ... }
// //     console.log(findItem(menu, 9)); // Not Found


// //     const getPrice = (cart, index)=>{
// //         try{
// //             return cart[index].price;
// //         }catch(error){
// //             console.log("Cannot find the error.message",error.message)
// //             return 0;
// //         }
// //     }

// //     try {
// //         const price = JSON.parse("not valid json");
// //         console.log(price);
// //       } catch (error) {
// //         console.log("Something went wrong:", error.message);
// //       }
// //       console.log("Program keeps running");


// //       console.log(getPrice([{ name: "Latte" }], 0)); // undefined, not 0


const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function getMenu() {
  console.log("1. asking server");
  await wait(1000);
  console.log("2. server answered");
  throw new Error("Server down")
}

async function getMenuSafe() {
  try {
   return await getMenu()
    
  } catch (error) {
    console.log("couldn't load any items",error.message)
    return []
    
  }
  
}


async function main() {
  const safeMenu =  getMenuSafe()
  console.log(safeMenu)
  const menu = await getMenuSafe();
  console.log("3. got", menu.length, "items");
}

main();
console.log("4. end of file");


// const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// async function getMenu() {
//   console.log("1. asking server");
//   await wait(1000);
//   console.log("2. server answered");
//   return [{ name: "Latte", price: 200 }];
// }

// async function main() {
//   const menu =  getMenu();
//   console.log("3. got", menu.length, "items");
// }

// main();
// console.log("4. end of file");


1. asking server
4. end of file
2. server answered
couldn't load any items Server down
[]
1. asking server
2. server answered
couldn't load any items Server down
3. got 0 items
one where i removed await 
