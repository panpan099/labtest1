let age: number;
let disc: boolean;
let pice: number;
let LP: number;
let dis2: number;
let sum: number;
disc = true;
age = 60;

if (age <= 12){
    pice = 60;
    if(disc == true){
        dis2 = 10;
        LP = 60 * dis2/100;
        sum = pice - LP;
    }
    else{
        dis2 = 0;
        LP = pice * dis2/100;
        sum = pice - LP;
    }
    console.log(`คุณอายุ: ${age} ปี ตั๋วราคาปกติ ${pice} บาท ได้รับส่วนลด ${dis2}% ราคาสุทธิ ${sum} บาท`)
}
    if (age <= 59){
        pice = 120;
        if(disc == true){
            dis2 = 10;
            LP = pice * dis2/100;
            sum = pice - LP;
        }
        else{
            dis2 = 0;
            LP = pice * dis2/100;
            sum = pice - LP;
        }
        console.log(`คุณอายุ: ${age} ปี ตั๋วราคาปกติ ${pice} บาท ได้รับส่วนลด ${dis2}% ราคาสุทธิ ${sum} บาท`)
    }
    if (age >= 60){
        pice = 100;
        if(disc == true){
            dis2 = 10;
            LP = pice * dis2/100;
            sum = pice - LP;
        }
        else{
            dis2 = 0;
            LP = pice * dis2/100;
            sum = pice - LP;
        }
        console.log(`คุณอายุ: ${age} ปี ตั๋วราคาปกติ ${pice} บาท ได้รับส่วนลด ${dis2}% ราคาสุทธิ ${sum} บาท`)
    }