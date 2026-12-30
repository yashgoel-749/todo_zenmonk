const readline = require("readline");
let rl = readline.createInterface({
        input: process.stdin, 
        output: process.stdout
});
let tasks=[];
console.log("----TODO APP----");
function menu(){
console.log("\nEnter 0 for exit ");
console.log("Enter 1 for add ");
console.log("Enter 2 for delete ");
console.log("Enter 3 for display all ");
rl.question('Enter Option : ' , (input)=> {
    const value=parseInt(input,10);
    switch(value){
        case 0:
            console.log("End ");
            rl.close();
            break;
        case 1:
            console.log("Add Task  ");
            rl.question('whats ur task ? : ', (input)=>{
                tasks.push(input);
                menu();
            });
            break;
        case 2:
            if(tasks.length==0){
                console.log("No tasks");
                menu();
            }
            else{
                tasks.forEach((task,i)=>console.log(`${i+1}.${task}`));
                rl.question('Enter task number to delete : ' ,(input)=>{
                    const index=parseInt(input,10);
                    if(index>0 && index<=tasks.length-1){
                    tasks.splice(index-1,1);
                    menu();
                    }
                    else{
                        console.log("Invalid Task Number");
                        menu();
                    }
                });
            }
            break;
        case 3:
            console.log("All Tasks : ");
            if(tasks.length==0){
                console.log("empty");
            }
            else{
                tasks.forEach((task, i) => console.log(`${i + 1}. ${task}`));
            }
            menu();
            break;
        default:
            console.log('Invalid');
            menu();
    }
});
}
menu();