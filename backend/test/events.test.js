const test = require('node:test');
const assert = require('node:assert');
const parcelEvents = require('../events/parcelEvents');
require('../listeners/notificationListener');

test('parcel-booked is handled in the background', async () => {
  const logs = [];
  const orig = console.log;
  console.log = (m) => logs.push(m);
  try {
    parcelEvents.emit('parcel-booked', { trackingId: 'SP1', destinationCity: 'Pune', email: 'a@b.com' });
    assert.ok(logs.some((l) => l.startsWith('[NOTIFY] start')));
    assert.ok(!logs.some((l) => l.startsWith('[NOTIFY] done'))); // emit returned before the 2s delay
    await new Promise((r) => setTimeout(r, 2200));
    assert.ok(logs.some((l) => l.startsWith('[NOTIFY] done')));
  } finally {
    console.log = orig;
  }
});
