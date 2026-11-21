import { FeedSimulator, TICK_MS, type WorkerCommand } from "./engine";

let simulator: FeedSimulator | null = null;
let timer: ReturnType<typeof setInterval> | undefined;

self.onmessage = (event: MessageEvent<WorkerCommand>) => {
  const command = event.data;
  switch (command.type) {
    case "start":
      simulator ??= new FeedSimulator(command.rate);
      simulator.setRate(command.rate);
      clearInterval(timer);
      timer = setInterval(() => {
        self.postMessage(simulator!.tick(performance.now()));
      }, TICK_MS);
      break;
    case "rate":
      simulator?.setRate(command.rate);
      break;
    case "stop":
      clearInterval(timer);
      timer = undefined;
      break;
  }
};
