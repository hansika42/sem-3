const EventEmitter = require("events");

class MyEmitter extends EventEmitter {}
const event = new MyEmitter();

event.on("greet", (msg) => {
  console.log(`Hello ${msg}`);
});

event.on("exit", () => {
  console.log("Exiting MyEmitter application...");
});

event.emit("greet", "CSE 21, this is FSD class");
event.emit("exit");