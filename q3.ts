let dailysales: number[] = [15000,5500,4200,8900,7300,9600,12500];
let i: number = 0;
console.log(`ยอดขายแต่ละวันในสัปดาห์นี้ :`);
do{
    console.log(`ยอดขายวันที่ ${i+1} ${dailysales[i]}`);
    ++i
}while(i < 7)
    i = 0
do{ 
    
    if (dailysales[i] >=  10000){
        console.log(`วันที่ ${i+1} ขายดี ${dailysales[i]} บาท`);
    }
    ++i
}while(i < 7)
let avg: number =( dailysales[0] + dailysales[1] + dailysales[2] + dailysales[3] + dailysales[4] + dailysales[5] + dailysales[6]) / 7
    console.log(`ค่าเฉลี่ยของยอดขายทั้ง7วันคือ: ${avg} `)
