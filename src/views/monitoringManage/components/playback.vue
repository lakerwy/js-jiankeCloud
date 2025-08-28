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
					<div class="playSecondBack-conatiner" id="playSecondBack-conatiner">
						<div id="playSecondBack"></div>
						<div v-if="!player" flex="main:center cross:center" class="h-full text-24 text-white">
							选择设备列表的任一设备
						</div>
					</div>
				</div>
			</a-col>
		</a-row>
	</div>
</template>

<script setup>
	import EZUIKit from 'ezuikit-js'
	const deviceList = inject('deviceList')
	const accessToken = inject('accessToken')
	const player = ref()
	const ezopenInit = (item) => {
		if (item) {
			let mainVideo = document.querySelector('.playSecondBack-conatiner')
			player.value = new EZUIKit.EZUIKitPlayer({
				id: 'playSecondBack',
				width: mainVideo.clientWidth,
				height: mainVideo.clientHeight,
				template: '02ccb5458d894892a891c58a25229f0d',
				url: `ezopen://SLVICG@open.ys7.com/${item.deviceSerial}/1.rec`,
				accessToken: accessToken.value,
				useHardDev: true //开启高性能模式
			})
		}
	}
	function setDevice(item) {
		nextTick(() => {
			player.value && player.value.stop()
			ezopenInit(item)
		})
	}

	onBeforeUnmount(() => {
		player.value && player.value.stop() // 销毁
	})
	defineExpose({ ezopenInit })
</script>

<style lang="scss" scoped>
	.video-monitor-device-container {
		.playSecondBack-conatiner {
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
		overflow-y: auto;
		background: #fff;
		height: 620px;
		min-width: 300px;
	}
	.video-monitor-sider-bar::-webkit-scrollbar {
		width: 0; /* 隐藏滚动条 */
		height: 0; /* 隐藏滚动条 */
	}
	:deep() .ant-card-body {
		padding: 2px 0 0 0 !important;
	}
</style>
