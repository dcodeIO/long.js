/// <reference path="../../umd/index.d.ts" />

Long.fromValue(1);
Long.fromBytesBE(new Uint8Array(8));

var long = new Long(0, 0);
long.toNumber();

function test(long: Long) {}
