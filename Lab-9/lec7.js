console.log("\n=== ЛЕКЦІЯ 7 (Об'єкти та ООП) ===");

// ДЗ 1–3 з презентації Lec7: об'єкт car, методи та ланцюжковий виклик
var car = {
  speedometer: 0
};

Object.defineProperties(car, {
  setSpeed: {
    value: function (val) {
      this.speedometer = val;
      return this;
    },
    enumerable: true
  },
  getSpeed: {
    value: function () {
      console.log("Поточна швидкість:", this.speedometer);
      return this;
    },
    enumerable: true
  },
  clearSpeed: {
    value: function () {
      this.speedometer = 0;
      console.log("Швидкість очищено:", this.speedometer);
      return this;
    },
    enumerable: true
  }
});

console.log("Ланцюжковий виклик car:");
car.setSpeed(200).setSpeed(300).getSpeed().clearSpeed();

// Завдання 2 до ЛР №9: 3 класи ES6 з прототипним наслідуванням
class Transport {
  constructor(brand, maxSpeed) {
    this.brand = brand;
    this.maxSpeed = maxSpeed;
  }
  info() {
    return "Транспорт: " + this.brand + ", макс. швидкість: " + this.maxSpeed + " км/год";
  }
}

class Car extends Transport {
  constructor(brand, maxSpeed, doors) {
    super(brand, maxSpeed);
    this.doors = doors;
  }
  info() {
    return super.info() + ", дверей: " + this.doors;
  }
}

class ElectricCar extends Car {
  constructor(brand, maxSpeed, doors, batteryKWh) {
    super(brand, maxSpeed, doors);
    this.batteryKWh = batteryKWh;
  }
  info() {
    return super.info() + ", батарея: " + this.batteryKWh + " кВт·год";
  }
}

var myTesla = new ElectricCar("Tesla Model 3", 225, 4, 75);
console.log(myTesla.info());
console.log("myTesla instanceof ElectricCar:", myTesla instanceof ElectricCar);
console.log("myTesla instanceof Car:", myTesla instanceof Car);
console.log("myTesla instanceof Transport:", myTesla instanceof Transport);