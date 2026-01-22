import FlyStrategy from "./FlyStrategy";

// Fast flying strategy
class FastFly implements FlyStrategy {
    fly(): void {
        console.log("Flying fast like a rocket!");
    }
}

export default FastFly;
