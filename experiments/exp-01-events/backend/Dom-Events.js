const EventEmitter = require("events");

class Button extends EventEmitter {
  click() {
    console.log("\nCalling button click event");
    this.emit("click");
  }

  mouseover() {
    console.log("\nCalling button mouseover event");
    this.emit("mouseover");
  }
}

const button = new Button();

button.on("click", () => {
  console.log("Button clicked!");
});

button.on("mouseover", () => {
  console.log("Button hovered!");
});

// Trigger the simulated DOM events
button.mouseover();
button.click();