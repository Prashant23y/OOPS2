import FlyStrategy from "./FlyStrategy";

// No flying strategy
class NoFly implements FlyStrategy {
    fly(): void {
        console.log("I cannot fly");
    }
}

export default NoFly;
