let watermark = {}
let observer
let setWatermark = (str) => {
	let id = 'watermarkId'
	if (document.getElementById(id) !== null) {
		document.body.removeChild(document.getElementById(id))
	}
	let can = document.createElement('canvas')
	can.width = 250
	can.height = 140

	let cans = can.getContext('2d')
	cans.rotate((-15 * Math.PI) / 160)
	cans.font = '14px Reggae One'
	cans.fillStyle = 'rgba(0, 0, 0, 0.2)'
	cans.textAlign = 'left'
	cans.textBaseline = 'middle'
	cans.fillText(str, can.width / 20, can.height)

	let div = document.createElement('div')
	div.id = id
	const styleStr = `
    pointer-events: none;
    top: 0px;
    left: 0px;
    position: fixed;
    z-index: 100000;
    width: ${document.documentElement.clientWidth}px;
    height: ${document.documentElement.clientHeight}px;
    background: url(${can.toDataURL('image/png')}) left top repeat;`
	div.setAttribute('style', styleStr)
	document.body.appendChild(div)

	observer = new MutationObserver(() => {
		const wmInstance = document.getElementById(id)
		if (!wmInstance || wmInstance.getAttribute('style') !== styleStr) {
			//如果标签在，只修改了属性，重新赋值属性
			if (wmInstance) {
				wmInstance.setAttribute('style', styleStr)
			} else {
				document.body.appendChild(div)
			}
		}
	})
	observer.observe(document.body, {
		attributes: true,
		subtree: true,
		childList: true
	})

	return id
}

// 该方法只允许调用一次
watermark.set = (str) => {
	let id = setWatermark(str)
}

const outWatermark = (id) => {
	if (observer) {
		observer.disconnect()
	}
	if (document.getElementById(id) !== null) {
		const div = document.getElementById(id)
		div.style = 'display: none;'
	}
}
watermark.out = () => {
	const str = 'watermarkId'
	outWatermark(str)
}

export default watermark
