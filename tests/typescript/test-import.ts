import Long from "../../index.js";

Long.fromValue(1);

const bytes = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
Long.fromBytes(bytes);
Long.fromBytesLE(bytes);
Long.fromBytesBE(bytes);
const readonlyBytes = [1, 2, 3, 4, 5, 6, 7, 8] as const;
Long.fromBytes(readonlyBytes);

var long = new Long(0, 0);
long.toNumber();

function test(long: Long) {}

export default Long;
