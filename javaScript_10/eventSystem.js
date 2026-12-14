// homework // eventEmitter

function makeEmitter() {
  const handlers = {};

  return {
    on(name, handler) {
      if (!handlers[name]) {
        handlers[name] = [];
      }
      handlers[name].push(handler);
    },
    emit(name, data) {
      if (!handlers[name]) return;
      handlers[name].forEach((handler) => handler(data));
    },

    off(name, handler) {
      if (!handlers[name]) return;
      handlers[name] = handlers[name].filter((h) => h !== handler);
    },
  };
}

const emitter = makeEmitter();

const greet = (name) => console.log(`Sveikas, ${name}!`);
const log = (name) => console.log(`[LOG] prisijungė ${name}`);
const bye = (name) => console.log(`Viso gero, ${name}!`);

emitter.on("login", greet);
emitter.on("login", log);
emitter.on("logout", bye);

emitter.emit("login", "Ona");
emitter.emit("logout", "Ona");
emitter.emit("nieko", "Ona");

emitter.off("login", greet);
emitter.emit("login", "Jonas");
