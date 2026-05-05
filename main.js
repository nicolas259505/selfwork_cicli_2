let s = 0;
let counter = 0;
let m = 0;
for (let i = 1 ; i <= 20 ; i++){
    if ( i % 2 == 0){
        console.log(i);
        
    }else {
        s = (i + s);      
        counter ++;  
        m = s / counter;      

    }


} 

console.log(`La media dei numeri dispari è ` + m );







