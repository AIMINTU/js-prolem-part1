//12 inch=1 feet
function inchToFeet(inch){
    const feet=inch/12;
    return feet;
}
const shuvoHeight=inchToFeet(75)
console.log(shuvoHeight)

console.log('-----------------Height----------------------')

function inchToFeet2(inch){
    const feetFraction=inch/12
    const feetNumber=(parseInt(feetFraction))
    const inchRemaining=inch%12;
    const result=feetNumber+' ft '+inchRemaining+' inch ';
    return result;
}

const shuvoHeight2=inchToFeet2(75)
console.log(shuvoHeight2)
console.log('------------mile to kilometer----------------')
// 1 mile= 1.60934 km
function mileToKilometer(mile){
    const kilo=mile*1.60934;
    return kilo
}
const kilo2=mileToKilometer(50)
console.log(kilo2)

console.log('---------------------Kilometer to mile------------------')
function kilometerToMile(kilo){
    const mile=kilo*0.621371;
    return mile;
}
const mile2=kilometerToMile(60)
console.log(mile2)