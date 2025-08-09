let count1 = 0;

let target1 = 105;

let speed1 = 6;

const counter1 = document.getElementById ("counter1");

const interval1 = setInterval(()=>{
    if ( count1 < target1) {
        count1++;
        counter1.innerText = count1;
    } else{
      clearInterval(interval1);
    }
}, 100);

let count2 = 0;

let target2 = 12;

let speed2 = 0.2;

const counter2 = document.getElementById ("counter2");

const interval2 = setInterval(()=>{
    if ( count2 < target2) {
        count2++;
        counter2.innerText = count2;
    } else{
      clearInterval(interval2);
    }
}, 200);

let count3 = 0;

let target3 = 10;

let speed3 = 0.1;

const counter3 = document.getElementById ("counter3");

const interval3 = setInterval(()=>{
    if ( count3 < target3) {
        count3++;
        counter3.innerText = count3;
    } else{
      clearInterval(interval3);
    }
}, 200);