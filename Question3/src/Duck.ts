import FlyStrategy from "./FlyStrategy";

// Duck class uses fly strategy
class Duck {
    flyStrategy: FlyStrategy;

    constructor(flyStrategy: FlyStrategy) {
        this.flyStrategy = flyStrategy;
    }

    performFly(): void {
        this.flyStrategy.fly();
    }

    setFlyStrategy(flyStrategy: FlyStrategy): void {
        this.flyStrategy = flyStrategy;
    }
}

export default Duck;
