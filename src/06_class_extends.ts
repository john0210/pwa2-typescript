// ------------------------------
// 클래스 상속

class Mammal {
		constructor(
		protected name: string,
		protected residence: string
	) {}

		public breath(): void {
		console.log(`${this.name}이/가 폐호흡합니다.`)
	}
}

class Whale extends Mammal {
	public swimming(): void {
		console.log(`${this.name}이/가 헤험칩니다.`)
	}
}

class FlyingSquirrel extends Mammal{
		public flying(): void {
		console.log(`${this.name}이/가 날아갑니다.`)
	}
}

// 오버 라이딩

