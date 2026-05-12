const events = require('events');
const logEmitter = new events.EventEmitter();

logEmitter.on('save', function() {
    console.log('Saving to Database...');
});

logEmitter.on('save', function() {
    console.log('Updating UI status...');
});

logEmitter.emit('save');