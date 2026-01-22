import Duck from "./Duck";
import FastFly from "./FastFly";
import NoFly from "./NoFly";

const duck = new Duck(new FastFly());
duck.performFly();

duck.setFlyStrategy(new NoFly());
duck.performFly();
