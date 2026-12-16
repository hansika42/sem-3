console.log("1. Start (Synchronous)");

setTimeout(() => {
  console.log("5. setTimeout (Timers phase)");
}, 0);

setImmediate(() => {
  console.log("6. setImmediate (Check phase)");
});

process.nextTick(() => {
  console.log("3. process.nextTick (NextTick microtask queue - highest priority)");
});

Promise.resolve().then(() => {
  console.log("4. Promise.then (Promise microtask queue)");
});

console.log("2. End (Synchronous)");