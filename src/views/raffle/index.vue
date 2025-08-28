<!--抽奖组件-->
<template>
	<div style="position: fixed; bottom: 0px; right: 10px; z-index: 99">
		<audio loop ref="audioRef" width="50" height="100%">
			<source src="../../assets/music.mp3" />
		</audio>
		<audio ref="yhhRef" width="50" height="100%">
			<source src="../../assets/yhh.mp3" />
		</audio>
	</div>
	<div class="main_container" style="position: relative">
		<div style="margin: auto">
			<div id="myCanvasContainer">
				<canvas width="850" height="850" id="myCanvas" ref="canvasRef"> </canvas>
			</div>

			<div id="myTags">
				<ul v-show="false">
					<li v-for="(tag, index) in nameList.slice(0, 100)" :key="index">
						<a href="#" target="_blank" style="height: auto; width: 100%; font-size: 40px">
							{{ tag.name }}
						</a>
					</li>
				</ul>
			</div>
		</div>
		<div class="batch" v-show="isShow">
			<div class="player">
				<el-icon
					style="
						position: absolute;
						color: rgba(0, 0, 0, 0.548);
						top: 0;
						right: 0;
						margin: 5px 5px 0 10px;
						cursor: pointer;
					"
					size="20"
				>
					<Close @click="isShow = false"
				/></el-icon>
				<div style="margin-bottom: -85px">{{ curName }}</div>
				<br /><span style="font-size: 40px">{{ department }}</span>
			</div>
		</div>
		<!--控制盒子-->
		<el-form class="control-div">
			<el-form-item>
				<el-button class="btn" color="#b79900" @click="isParticipant = true">参与人员</el-button>
				<el-button class="btn" color="#b79900" @click="isHistoryList = true">抽奖历史</el-button>
			</el-form-item>
		</el-form>
		<el-form class="control-start" size="large">
			<el-form-item>
				<el-button class="btn" color="#b79900" :disabled="btnLoading" @click="clickBtn">{{
					isStop ? '开始' : '停止'
				}}</el-button>
			</el-form-item>
		</el-form>

		<!--组件-->
		<div class="com-div">
			<Participant :isParticipant="isParticipant" @close="isParticipant = false" @getNameList="getNameList" />
			<HistoryList :isHistoryList="isHistoryList" @close="isHistoryList = false" />
		</div>
	</div>
</template>

<script setup>
	import { Close } from '@element-plus/icons-vue'
	import { ref, computed, watch, onMounted, toRaw } from 'vue'
	import { ElMessage } from 'element-plus'
	import Participant from './components/Participant.vue'
	import HistoryList from './components/HistoryList.vue'
	import './tagcanvas.min.js'
	let curName = ref(),
		department = ref(''),
		optionsData = ref(['特等奖', '一等奖', '二等奖', '三等奖']), //奖项
		modeList = ref(['手动抽奖', '自动抽奖']),
		curMode = ref('手动抽奖'), //当前模式
		curOpt = ref('三等奖'), //当前选中
		defNum = ref([1, 1, 2, 3]), //自动模式默认奖项数量
		curOkList = ref([]), //当前自动模式中奖的人员
		noDataTip = '无数据',
		isStop = ref(true), //默认停止
		isParticipant = ref(false), //人员弹窗状态
		isHistoryList = ref(false),
		btnLoading = ref(false),
		isShow = ref(false),
		nameList = ref([]) //名字列表
	const audioRef = ref()
	const yhhRef = ref()
	const getNameList = (data) => {
		// nameList.value = data.filter((n) => n.name != 'test')
		nameList.value = data
		nextTick(() => {
			init()
		})
	}

	//点击按钮
	const clickBtn = async () => {
		if (isStop.value) {
			handleStart()
			toPlay('start')
		} else {
			handleStop()
			toPlay('end')
		}
	}

	//修改奖项数量
	const changeDefNum = (val) => {
		let allNum = defNum.value.reduce((a, b) => Number(a) + Number(b))
		if (!/^[1-9]\d*$/.test(val) || allNum > nameList.value.length) {
			ElMessage.error('输入错误！必须输入正整数且奖项总数不能大于总参与人数！！')
			return
		}
	}

	//自动处理
	const autoHandle = () => {
		let tabData = JSON.parse(localStorage.getItem('tabData')) //取出总人员
		let allNum = defNum.value.reduce((a, b) => Number(a) + Number(b)) //计算总奖项数量
		if (!/^[1-9]\d*$/.test(defNum.value[0])) {
			ElMessage.error('奖项数量设置错误！')
			return
		}
		if (!/^[1-9]\d*$/.test(defNum.value[1])) {
			ElMessage.error('奖项数量设置错误！')
			return
		}
		if (!/^[1-9]\d*$/.test(defNum.value[2])) {
			ElMessage.error('奖项数量设置错误！')
			return
		}
		if (!/^[1-9]\d*$/.test(defNum.value[3])) {
			ElMessage.error('奖项数量设置错误！')
			return
		}
		if (tabData.length < allNum) {
			ElMessage.error('剩余抽奖人数不足！')
			return
		}
		handleStart()
		setTimeout(() => {
			let luckDrawHis = JSON.parse(localStorage.getItem('luckDrawHis'))
				? JSON.parse(localStorage.getItem('luckDrawHis'))
				: [] // 获取抽奖历史
			let sureTime = new Date().toLocaleString() //中将时间
			let list = shuffle(tabData) // 乱序数组
			curOkList.value = [] //置空
			list.forEach((l, index) => {
				if (index < allNum) {
					let prizeName = '' //根据index、defNum与optionsData确定奖项
					if (
						index <
						Number(defNum.value[0]) + Number(defNum.value[1]) + Number(defNum.value[2]) + Number(defNum.value[3])
					) {
						prizeName = optionsData.value[3]
					}
					if (index < Number(defNum.value[0]) + Number(defNum.value[1]) + Number(defNum.value[2])) {
						prizeName = optionsData.value[2]
					}
					if (index < Number(defNum.value[0]) + Number(defNum.value[1])) {
						prizeName = optionsData.value[1]
					}
					if (index < Number(defNum.value[0])) {
						prizeName = optionsData.value[0]
					}
					curOkList.value.push({
						prize: prizeName, //奖项
						name: l.name, //姓名
						department: l.department, //部门
						time: sureTime
					})
				}
			})
			luckDrawHis = luckDrawHis.concat(curOkList.value) //将luckDrawHis与curOkList合并
			localStorage.setItem('luckDrawHis', JSON.stringify(luckDrawHis)) //数据存入本地
			let tempList = [] //临时列表
			nameList.value.forEach((n) => {
				if (!luckDrawHis.map((l) => l.name).includes(n.name)) {
					tempList.push(n) // 将不在luckDrawHis中的人员添加到临时列表
				}
			})
			nameList.value = tempList //重新赋值姓名列表
			localStorage.setItem('tabData', JSON.stringify(nameList.value)) //数据存入本地
			isStop.value = true //停止循环
		}, 200 * allNum)
	}

	//点击开始
	const handleStart = () => {
		if (nameList.value.length == 0) {
			// showMsg.value = "请先导入参与人员数据！";
		} else {
			isStop.value = false
			isShow.value = false

			forNameList(nameList.value) //循环数组
		}
	}

	//洗牌算法(乱序数组)
	const shuffle = (arr) => {
		return arr
			.map((item) => ({ item, sort: Math.random() }))
			.sort((a, b) => a.sort - b.sort)
			.map(({ item }) => item)
	}

	//循环列表
	const forNameList = (list) => {
		list = shuffle(list) // 乱序数组
		start()
		for (let i = 0; i < list.length; i++) {
			setTimeout(() => {
				if (!isStop.value) {
					curName.value = list[i].name
					department.value = list[i].department
					i == list.length - 1 && forNameList(nameList.value) //数组耗尽循环
				}
			}, 50 * i)
		}
	}

	//停止
	const handleStop = async () => {
		let tabData = JSON.parse(localStorage.getItem('tabData')) //取出总人员
		let luckDrawHis = JSON.parse(localStorage.getItem('luckDrawHis'))
			? JSON.parse(localStorage.getItem('luckDrawHis'))
			: []
		tabData.forEach((t) => {
			if (t.name == curName.value) {
				luckDrawHis.push({
					name: curName.value, //姓名
					department: t.department, //部门
					time: new Date().toLocaleString() //时间
				})
			}
		})
		btnLoading.value = true
		setTimeout(() => {
			stop()
			isShow.value = true
			btnLoading.value = false
		}, 800)

		localStorage.setItem('luckDrawHis', JSON.stringify(luckDrawHis)) //数据存入本地
		let tempList = [] //临时列表
		nameList.value.forEach((n) => {
			if (n.name !== curName.value) {
				tempList.push(n)
			}
		})
		nameList.value = tempList //重新赋值姓名列表
		localStorage.setItem('tabData', JSON.stringify(nameList.value)) //数据存入本地
		isStop.value = true //停止循环
	}
	//球开始
	const canvasRef = ref()

	function init() {
		try {
			TagCanvas.Start('myCanvas', 'myTags', {
				textColour: '#fff',
				dragControl: 1,
				decel: 1.95,
				textHeight: 23,
				noMouse: true,
				radiusX: 1.15, // 水平方向半径，增大数值使圈更宽
				radiusY: 1.15, // 垂直方向半径，增大数值使圈更高
				radiusZ: 1.15, // 深度方向半径，增大数值使圈更深
				textFont: 'SimHei',
				txtOpt: true,
				minSpeed: 0.001,
				initial: [0.1 * Math.random() + 0.01, -(0.1 * Math.random() + 0.01)]
			})
		} catch (e) {
			document.getElementById('myCanvasContainer').style.display = 'none'
		}
	}
	function start() {
		TagCanvas.SetSpeed('myCanvas', [5, 1])
	}
	function getSpeed() {
		return [0.5 * Math.random() + 0.01, -(0.1 * Math.random() + 0.01)]
	}
	function stop() {
		TagCanvas.SetSpeed('myCanvas', getSpeed())
		TagCanvas.Reload('myCanvas')
	}
	function handleEnterKey(event) {
		if (event.keyCode === 13 || event.key === 'Enter') {
			clickBtn()
		}
	}
	function toPlay(type) {
		if (type === 'start') {
			if (audioRef.value) {
				audioRef.value.play()
				audioRef.value.volume = 0.5
			}
		} else {
			if (yhhRef.value) {
				audioRef.value.pause()
				yhhRef.value.play()
				yhhRef.value.volume = 1
			}
		}
	}
	onMounted(() => {
		let tabList = JSON.parse(localStorage.getItem('tabData'))
		tabList && (nameList.value = tabList)
		nextTick(() => {
			init()
		})
	})
	onUnmounted(() => {})
</script>

<style lang="scss" scoped>
	:deep(.el-form-item__label) {
		color: #fff;
	}

	:deep(.el-radio-button__inner) {
		background-color: #b79900;
		font-weight: 900;
		border: 0px solid #f00;
		color: #fff;

		&:hover {
			border: 0px solid #f00;
			color: #fff;
		}
	}

	:deep(.el-radio-button__original-radio:checked + .el-radio-button__inner) {
		background-color: #fd3c3c;
		color: #fff;
		border: 0px solid #f00;
	}

	.main_container {
		width: 100%;
		height: 100%;
		background-image: url('./img/bg.jpg');
		background-size: cover;
		background-position: center;
		display: flex;

		.show-name {
			height: 65vh;
			width: 65vh;
			background: linear-gradient(to bottom, #fffbe8, #e4b393);
			box-shadow: 0 0 10px rgba(126, 0, 6, 0.5);
			margin: auto;
			cursor: pointer;
			display: flex;
			align-items: center;
			justify-content: center;
			text-align: center;
			font-size: 15vh;
			font-weight: 900;
			color: #d41219;
			border-radius: 100%;
			user-select: none;

			&:hover {
				background: linear-gradient(to bottom, #ffdfa9, #ffb250);
				box-shadow: 0 0 10px rgba(96, 0, 4, 0.5);
			}
		}

		.control-div {
			padding: 2vh;
			width: 30vw;
			position: absolute;
			right: 0;
			top: 0;
			left: 10px;

			.btn {
				color: #fff;
			}
		}
		.control-start {
			padding: 2vh;
			// width: 60vw;
			position: absolute;
			right: 80px;
			top: 300px;

			.btn {
				// width: 100%;
				// height: 100%;
				background-image: url('./img/btn.png');
				background-color: unset;
				border: unset;
				border-radius: 100%;
				background-size: cover;
				background-position: center;
				width: 30vh;
				height: 30vh;
				font-size: 40px;
				color: #fff;
			}
		}
	}
	.player {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%); /* 使用 transform 属性将 div 水平垂直居中 */
		margin: auto;
		font-size: 80px;

		width: auto;
		max-width: 100%;
		max-height: 100%;
		text-align: center;
		background: linear-gradient(to bottom, #fffbe8, #e4b393);
		line-height: 80px;
		color: #d41219;
		border-radius: 10px;
		box-shadow: 0 5px 10px rgba(0, 0, 0, 0.8);
		transition: all 0.1s;
		padding: 30px;
	}
</style>
