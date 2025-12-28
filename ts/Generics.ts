function createPair<S, T>(v1: S, v2: T): [S, T] {
  return [v1, v2];
}

console.log(createPair<string, number>('hello', 42)); // ['hello', 42]
console.log(createPair('world', true)); // ['world', true]
console.log("--------------------------------------");

class NamedValue<T> {
  private _value: T | undefined;

  constructor(private name: string) {}

  public setValue(value: T) {
    this._value = value;
  }

  public getValue(): T | undefined {
    return this._value;
  }

  public toString(): string {
    return `${this.name}: ${this._value}`;
  }
}
      
const value = new NamedValue<number>('myNumber');
value.setValue(10);
console.log(value.getValue()); // myNumber: 10
console.log(value.toString()); // myNumber: 10

const strValue = new NamedValue<string>('myString');
strValue.setValue('hello');
console.log(strValue.getValue()); // myString: hello
console.log(strValue.toString()); // myString: hello

const boolValue = new NamedValue<boolean>('myBoolean');
boolValue.setValue(true);
console.log(boolValue.getValue()); // myBoolean: true
console.log(boolValue.toString()); // myBoolean: true
console.log("--------------------------------------");
console.log("-----------------Type Aliases---------------------");

type Wrapped<T> = { value: T };

const wrappedValue: Wrapped<number> = { value: 10 };
console.log(wrappedValue.value); // 10

const wrappedString: Wrapped<string> = { value: 'hello' };
console.log(wrappedString.value); // hello
console.log("--------------------------------------");
class NamedValue2<T = string> {
  private _value: T | undefined;

  constructor(private name: string) {}

  public setValue(value: T) {
    this._value = value;
  }

  public getValue(): T | undefined {
    return this._value;
  }

  public toString(): string {
    return `${this.name}: ${this._value}`;
  }
}

let value2 = new NamedValue2('myNumber');
value2.setValue('myValue');
console.log(value2.toString()); // myNumber: myValue
console.log("--------------------------------------");
function createLoggedPair<S extends string | number, T extends string | number>(v1: S, v2: T): [S, T] {
  console.log(`creating pair: v1='${v1}', v2='${v2}'`);
  return [v1, v2];
}
console.log(createLoggedPair('hello', 42)); // ['hello', 42]
console.log(createLoggedPair(100, 'world')); // [100, 'world']
// console.log(createLoggedPair(true, 42)); // Error: Argument of type 'boolean' is not assignable to parameter of type 'string | number'.
console.log("--------------------------------------");
