<template>
	<div>
		<a-row :gutter="20">
			<a-col :span="5">
				<div class="video-monitor-sider-bar">
					<a-card :bordered="false" title="设备列表">
						<a-menu mode="inline" :border="false">
							<a-sub-menu :key="key" v-for="(value, key) in deviceList">
								<template #title>{{ key }}</template>
								<a-menu-item :key="item.id" v-for="(item, index) in value" @click="setDevice(item)">
									{{ item.deviceName }}
								</a-menu-item>
							</a-sub-menu>
						</a-menu>
					</a-card>
				</div>
			</a-col>

			<a-col :span="19">
				<div class="video-monitor-device-container">
					<div class="live-player-conatiner" id="live-player-conatiner">
						<div class="multiple-player-window">
							<div class="player-window-item" v-for="(item, index) in 4">
								<div class="close-button" @click="removeDevice(index)" v-if="playerInstances[index]">×</div>
								<div class="main-video">
									<div :id="`showDomain-${index}`"></div>
									<div
										v-if="playerInstances[index] == null"
										flex="main:center cross:center"
										class="h-full text-24 text-white"
									>
										选择设备列表的任一设备
									</div>
								</div>

								<div v-if="playerInstances[index] == null" class="item-index">{{ index + 1 }}</div>
							</div>
						</div>
					</div>
				</div>
			</a-col>
		</a-row>
	</div>
</template>

<script setup>
	import { message } from 'ant-design-vue'
	import EZUIKit from 'ezuikit-js'
	const deviceList = inject('deviceList')
	const accessToken = inject('accessToken')
	const currentIndex = ref(0)
	const playerInstances = ref([null, null, null, null])

	function ezopenInit() {
		initPlayer()
	}
	function initPlayer(devices) {
		if (!!document.getElementById(`showDomain-${currentIndex.value}`)) {
			const parentDivList = document.getElementsByClassName('main-video')
			const divElement = document.createElement('div')
			divElement.id = `showDomain-${currentIndex.value}`
			parentDivList[currentIndex.value].appendChild(divElement)
		}
		playerInstances.value[currentIndex.value] = {
			instance: new EZUIKit.EZUIKitPlayer({
				id: `showDomain-${currentIndex.value}`,
				width: 465,
				height: 307,
				template: '893749193ea84288852bd699cbea3edc',
				url: `ezopen://SLVICG@open.ys7.com/${devices.deviceSerial}/1.live`,
				accessToken: accessToken.value,
				useHardDev: true
			}),
			data: devices
		}
	}
	function setDevice(item) {
		if (playerInstances.value.filter((v) => v != null).some((v) => v.data.deviceSerial === item.deviceSerial)) {
			message.warning('当前设备正在播放')
			return
		}
		if (playerInstances.value.filter((v) => v != null).length < 4) {
			initPlayer(item)
		} else {
			message.warning('最多仅支持四路视频同时播放，若想播放此设备，请关闭其中一个设备')
		}
	}
	function removeDevice(index) {
		if (playerInstances.value[index]) {
			playerInstances.value[index].instance.stop()
			playerInstances.value[index] = null
			const element = document.getElementById(`showDomain-${index}-wrap`)
			if (element) {
				element.parentNode.removeChild(element)
			}
		}
	}
	watch(
		() => playerInstances,
		(newValue, oldValue) => {
			const index = playerInstances.value.findIndex((v) => v == null)
			currentIndex.value = index == -1 ? 0 : index
		},
		{
			deep: true
		}
	)

	defineExpose({
		ezopenInit
	})
	onMounted(() => {})
	onBeforeUnmount(() => {
		if (playerInstances.value.length > 0) {
			playerInstances.value.forEach((v) => {
				if (v) {
					v.instance.stop() // 销毁播放器实例
					v.instance.destroy() // 销毁播放器实例
				}
			})
		}
	})
</script>

<style lang="scss" scoped>
	.video-monitor-device-container {
		.live-player-conatiner {
			background: #666;
			box-sizing: border-box;
			height: 620px;
			min-height: 620px;
			min-width: 936px;
			width: 936px;
			.multiple-player-window {
				align-items: flex-start;
				display: flex;
				flex-wrap: wrap;
				height: 100%;
				justify-content: flex-start;
				width: 100%;
				.player-window-item {
					border: 0.5px solid #fff;
					box-sizing: border-box;
					height: 50%;
					position: relative;
					width: 50%;
					.close-button {
						position: absolute;
						top: -2px;
						right: 5px;
						cursor: pointer;
						color: #fff;
						font-size: 20px;
						z-index: 1;
					}
					.item-index {
						bottom: 20px;
						color: #fff;
						font-size: 16px;
						position: absolute;
						right: 20px;
					}
				}
			}
		}
	}

	.main-video {
		width: 465px;
		height: 307px;
	}
	.video-monitor-sider-bar {
		background: #fff;
		height: 620px;
		overflow: auto;

		min-width: 300px;
	}
	.video-monitor-sider-bar::-webkit-scrollbar {
		display: none;
	}
	:deep() .ant-card-body {
		padding: 2px 0 0 0 !important;
	}
</style>
