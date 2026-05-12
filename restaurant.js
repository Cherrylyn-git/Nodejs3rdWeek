const events = require('events');
const orderSystem = new events.EventEmitter();

orderSystem.on('ready', function(orderFood) {
    console.log('Order: ' + orderFood + ' is ready! Please come to the counter.');
});

orderSystem.emit('ready', '1-pc Burger Steak');
orderSystem.emit('ready', 'Yumburger');
orderSystem.emit('ready', 'Crunchy Chiken Sandwich');