import Big from 'big.js'
export const calcFn = {
	add() {
		const arg = Array.from(arguments)
		return (
			arg
				.reduce((total, num) => {
					return new Big(total).plus(new Big(num))
				})
				.toString() * 1
		)
	},
	sub() {
		const arg = Array.from(arguments)
		return (
			arg
				.reduce((total, num) => {
					return new Big(total).minus(new Big(num))
				})
				.toString() * 1
		)
	},
	mul() {
		const arg = Array.from(arguments)
		return (
			arg
				.reduce((total, num) => {
					return new Big(total).times(new Big(num))
				})
				.toString() * 1
		)
	},
	divide() {
		const arg = Array.from(arguments)
		return (
			arg
				.reduce((total, num) => {
					return new Big(total).div(new Big(num))
				})
				.toString() * 1
		)
	}
}
