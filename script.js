const hasLicence = true;
const age = 19;
const isDrunk = true;

const canDriveCar = age > 18 && hasLicence  && !isDrunk;
console.log(`${canDriveCar ? 'может' : 'не может'}`);
