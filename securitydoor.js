const events = require('events'); 
const doorEmitter = new events.EventEmitter();

// The Listener
doorEmitter.on('access', function(data) {
    console.log('[' + data.time + ']: Access granted to user: ' + data.name);
});

var counter = 0;
var totalEntries = 0;

const securityTimer = setInterval(function(){
    var personName = '';

    if (counter == 0) {
        personName = 'Angel';
        counter = 1;
    } else if (counter == 1) {
        personName = 'Henneth';
        counter = 2;
    } else {
        personName = 'Pia';
        counter = 0;
    }

    doorEmitter.emit('access', {
        name: personName,
        time: '10:45 AM'
    });

    totalEntries++;

    if (totalEntries >= 5) { // fixed typo: totalEntrise → totalEntries
        console.log('System reached maximum logs. Stopping monitor...');
        clearInterval(securityTimer);
    }
}, 3000);