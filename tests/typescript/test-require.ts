import Long = require("../../umd/index.js");

Long.fromValue(1);
Long.fromBytesLE(new Uint8Array(8));

var long = new Long(0, 0);
long.toNumber();

function test(long: Long) {}

export = Long;
