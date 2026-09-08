function calculate_area(length, width) {
    return length * width;
}

a=calculate_area(5, 10);
console.log(a);

module.exports = { calculate_area };

import pi from './esm.js';