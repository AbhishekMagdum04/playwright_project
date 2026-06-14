class Car{
 
    setName(name){
        this.name = name;
    }
 
    startEngine(){
        console.log('Engine started for '+this.name);
    }
 
    stopEngine(){
        console.log('Engine stopped for '+this.name);
    }
}
 
//Maruti is child class
class Maruti extends Car{
    //child class own method.
    topSpeed(speed){
        console.log('Top speed for '+this.name ,'is ' +speed);
    }
 
}
 
let mycar = new Maruti();
mycar.setName('New Dezire');
mycar.startEngine();
mycar.stopEngine();
mycar.topSpeed(155);