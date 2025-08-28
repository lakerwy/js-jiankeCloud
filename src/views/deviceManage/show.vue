<template>
	<div class="indexcontainer">
		<div class="area">
			<div>
				<template v-for="(key, value) in showDataObj">
					<a-card class="mb-5" :title="value">
						<template #extra>
							<el-form v-if="key && key.length > 0">
								<el-button type="primary" :loading="loading" @click="handleClick(key[0].groupId, 'open')"
									>全部开启</el-button
								>
								<el-button type="danger" :loading="loading" @click="handleClick(key[0].groupId, 'close')"
									>全部关闭</el-button
								>
								<el-button type="info" @click="getDeviceList()">刷新</el-button>
							</el-form>
						</template>
						<div class="device-list" flex="">
							<div v-for="(item, index) in key" :key="index" class="device-card" flex="main:justify">
								<div style="cursor: grab">
									<div class="device-icon" :class="`btn${item.btnList.length}`"></div>
									<div class="mt-4 font-6 text-18">{{ item.deviceName }}</div>
								</div>
								<div class="device-btn" :class="{ disabled: item.disabled }">
									<div
										class="device-status"
										:class="[i.switchPower ? 'on' : 'off']"
										v-for="(i, i_index) in item.btnList"
										@click="toggleStatus(i, i_index, item, $event)"
									>
										<el-icon size="20" :class="i.switchPower ? 'on' : 'off'"><SwitchButton /></el-icon>
									</div>
									<!-- <div v-else class="text-15 text-red-500 font-7">离线</div> -->
								</div>
							</div>
						</div>
					</a-card>
				</template>
			</div>
		</div>
	</div>
</template>

<script setup>
	import { SwitchButton } from '@element-plus/icons-vue'
	import deviceApi from '@/api/components/Device/deviceApi'
	import _ from 'lodash'
	import { Swall } from '@/utils/common'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import * as dd from 'dingtalk-jsapi'
	import { getDDToken } from './hooks/useProject'

	const list = ref([])
	const loading = ref(false)
	const showDataObj = ref({})
	async function getDeviceList() {
		const res = await deviceApi.page()
		if (res.code == 200) {
			list.value = res.data.records
			list.value.forEach((item) => {
				item.btnList = []
				for (let i = 0; i <= 3; i++) {
					const element = item[`switchPower` + i]
					if (element != null) {
						item.btnList.push({ id: item.id, switchPower: element == 1, switchRestate: item[`switchRestate` + i] })
					}
				}
			})
			showDataObj.value = _.groupBy(list.value, 'groupName')
		}
	}
	async function toggleStatus(row, index, item, event) {
		let params = {}
		if (item.deviceType == 8) {
			params.switchPower1 = row.switchPower ? 0 : 1
		} else if (item.deviceType == 9) {
			params.switchPower1 = index == 0 ? (row.switchPower ? 0 : 1) : item.switchPower1
			params.switchPower2 = index == 1 ? (row.switchPower ? 0 : 1) : item.switchPower2
		} else if (item.deviceType == 10) {
			params.switchPower1 = index == 0 ? (row.switchPower ? 0 : 1) : item.switchPower1
			params.switchPower2 = index == 1 ? (row.switchPower ? 0 : 1) : item.switchPower2
			params.switchPower3 = index == 2 ? (row.switchPower ? 0 : 1) : item.switchPower3
		}
		nextTick(async () => {
			const ret = await deviceApi.operate({
				id: row.id,
				...params
			})
			if (ret.code == 200) {
				getDeviceList()
			} else {
				return
			}
			const deviceCard = event.target.closest('.device-card')
			deviceCard.classList.toggle(`${row.switchPower ? 'inactive' : 'active'}`)
			setTimeout(() => {
				deviceCard.classList.remove(`${row.switchPower ? 'inactive' : 'active'}`)
			}, 500)
		})
	}
	async function handleClick(groupId, type) {
		try {
			await ElMessageBox.confirm(`确定全部${type == 'open' ? '开启' : '关闭'}吗?`, '提示', {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			})
			loading.value = true
			const ret = await deviceApi.batchOperate({
				groupIds: [groupId],
				ids: [],
				switchType: type == 'open' ? 1 : 0
			})
			if (ret.code == 200) {
				Swall('success', '操作成功')
				getDeviceList()
				loading.value = false
			} else {
				Swall('error', ret.msg)
				loading.value = false
			}
		} catch (error) {}
	}

	onMounted(async () => {
		if (dd.env.platform != 'notInDingTalk') {
			await getDDToken()
			await getDeviceList()
		} else {
			await getDeviceList()
		}
	})
</script>

<style lang="scss" scoped>
	$action: orange;
	$disabled: rgb(188, 191, 195);
	.indexcontainer {
		margin: -11px;
		overflow: auto;
	}
	.area {
		height: 100vh;
		width: 100%;
		background-color: rgba(216, 222, 233, 0.517);
		padding: 20px;
	}
	.device-list {
		display: flex;
		gap: 20px;
		flex-wrap: wrap;
	}
	.device-card {
		z-index: 1;
		background-color: rgba(165, 157, 157, 0.479);
		width: 300px;
		height: 120px;
		margin-bottom: 20px;
		border-radius: 10px;
		box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
		padding: 15px 20px 10px 20px;
		position: relative;
		.device-icon {
			// 开关图片
			height: 35px;
			background-size: cover;
		}
		.btn1 {
			width: 35px;
			background-image: url('./img/btn1.png');
		}
		.btn2 {
			width: 35px;
			background-image: url('./img/btn2.png');
		}
		.btn3 {
			width: 49px;
			background-image: url('./img/btn3.png');
		}
		.device-btn {
			position: absolute;
			display: flex;
			gap: 10px;
			top: 15px;
			right: 10px;
			height: 100%;
			z-index: 1;
			&.disabled {
				pointer-events: none;
				opacity: 0.5;
			}
		}
		.device-name {
			font-size: 18px;
			font-weight: bold;
		}
		.device-status {
			cursor: pointer;
			height: 30px;
			width: 30px;
			border-radius: 50%;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		&::after {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			width: 0%;
			height: 100%;
			z-index: -1;
			border-radius: 5px;
			transition: 0.3s ease;
			display: flex;
			align-items: center;
			padding-left: 20px;
			font-weight: 600;
			color: white;
			font-size: 18px;
		}

		&.active {
			&::after {
				content: '已打开';
				background-color: $action;
				z-index: 2;
				left: auto;
				right: 0;
				width: 100%;
			}
		}
		&.inactive {
			&::after {
				content: '已关闭';
				background-color: $disabled;
				z-index: 2;
				left: auto;
				right: 0;
				width: 100%;
			}
		}
	}

	.on {
		color: white;
		background-color: $action;
	}
	.off {
		color: white;
		background-color: $disabled;
	}
</style>
