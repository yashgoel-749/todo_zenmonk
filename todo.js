const readline = require("readline");
let rl = readline.createInterface({
		input: process.stdin, 
        output: process.stdout
});
let tasks=[];

function add_task(title,description){
    const new_title=title.trim();
    const new_desc=description.trim();
    if(new_title.length==0){
        console.log("Invalid Empty Title of Task");
    }
    if(new_desc.length==0){
        console.log("Invalid Empty desciption of Task");
    }
    if(new_title.length>0 && new_desc.length>0){
        tasks.push({task:title , description:description});
        console.log("Task Added Successfully ! ");
    }
}

console.log("----TODO APP----");
function menu(){
console.log("\nEnter 0 for exit ");
console.log("Enter 1 for add ");
console.log("Enter 2 for delete ");
console.log("Enter 3 for display all ");
console.log("Enter 4 for Update");
rl.question('Enter Option : ' , (input)=> {
    const value=parseInt(input,10);
    switch(value){
        case 0:
            console.log("End ");
            rl.close();
            break;
        case 1:
            console.log("Add Task  ");
            rl.question('whats ur task ? : ', (tsk_input)=>{
                
                rl.question('Whats ur description ? : ' , (desc_input)=>{
                    add_task(tsk_input,desc_input);
                    menu();
                });
            });
            break;
        case 2:
            if(tasks.length==0){
                console.log("No tasks");
                menu();
            }
            else{
                tasks.forEach((item,i)=>console.log(`${i+1}.${item.task} -> ${item.description}`));
                rl.question('Enter task number to delete : ' ,(input)=>{
                    const index=parseInt(input,10);
                    if(index>0 && index<=tasks.length){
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
                console.log("No Tasks ");
            }
            else{
                tasks.forEach((item,i)=>console.log(`${i+1}.${item.task} -> ${item.description}`));
            }
            menu();
            break;
        case 4:
            tasks.forEach((item,i)=>console.log(`${i+1}.${item.task} -> ${item.description}`));
            rl.question('Which task number you want to update : ' ,(input)=>{
                const index=parseInt(input,10);
                if(index>0 && index<=tasks.length){
                    rl.question('Updated Task : ' ,(tsk_input)=>{
                        rl.question('Updated Description : ' , (desc_input)=>{
                            tasks[index-1]={task:tsk_input , description:desc_input};
                            menu();
                        })
                    });
                }
                else{
                    console.log("Task Number not found");
                    menu();
                }
            });
            break;
        default:
            console.log('Invalid');
            menu();
    }
});
}
menu();