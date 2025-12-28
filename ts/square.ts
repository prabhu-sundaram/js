interface Shape {
  getArea: () => number;
}

class Rectangle implements Shape {
      // using protected for these members allows access from classes that extend from this class, such as Square
  public constructor(protected readonly width: number, protected readonly height: number) {}

  public getArea(): number {
    return this.width * this.height;
  }

  public toString(): string {
    return `Rectangle[width=${this.width}, height=${this.height}]`;
  }  
}

class Square extends Rectangle {
  public constructor(width: number) {
    super(width, width);
  }

  // getArea gets inherited from Rectangle

  // this toString replaces the toString from Rectangle
  public override toString(): string {
    return `Square[width=${this.width}]`;
  }  
}

const myRectangle = new Rectangle(10, 20);
console.log(myRectangle.toString());
console.log(`The area of the rectangle is ${myRectangle.getArea()}.`);
console.log("--------------------------------------");

const mySquare = new Square(5);
console.log(mySquare.toString());
console.log(`The area of the square is ${mySquare.getArea()}.`);
console.log("--------------------------------------");
