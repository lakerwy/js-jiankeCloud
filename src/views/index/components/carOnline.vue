<template>
	<a-card title="科科用车实时车源" :bordered="false">
		<template #extra><a @click="goMore">更多</a></template>
		<h3 style="margin-top: -15px">
			车源状态:&nbsp<span :style="`color: ${txtColor}`">{{ txt }}</span>
		</h3>
		<div class="timeline-div">
			<dv-scroll-board :config="config" style="height: 294px; width: 100%" />
		</div>
	</a-card>
</template>

<script setup name="carOnline">
	import { ref, onMounted, reactive } from 'vue'
	import { GetVehicleInformationPageList } from '@/api/carKeke'
	// import { GetVehicleInformationPageList } from '@/api/carManage'
	import router from '@/router'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { processStatus } from '@/utils/constants'

	const userInfo = tool.data.get('USER_INFO')
	const tableList = ref([])

	onMounted(() => {
		// 进来后执行查询
		getList()
	})
	const config = reactive({
		header: ['车牌号', '车辆类型', '状态'],
		data: [],
		index: true,
		rowNum: 7,
		columnWidth: [50],
		headerBGC: '#f5f5f5',
		oddRowBGC: '#FAFAFA',
		evenRowBGC: '#90CEF7',
		align: ['center']
	})
	const txt = ref()
	const txtColor = ref()
	function statusFmt(tableList) {
		let num = tableList
			.filter((v) => ['鄂A1J759', '鄂A0Z83F', '鄂A4K0S1', '鄂A2JK02', '鄂A2JK03'].includes(v.licenseNo))
			.filter((v) => v.status == processStatus.COMPLETED).length
		if (num >= 3) {
			txt.value = '充足'
			txtColor.value = 'rgb(103, 194, 58)'
		} else if (num >= 2) {
			txt.value = '紧张(请先联系车辆管理员再申请用车)'
			txtColor.value = 'orange'
		} else {
			txt.value = '暂无可用车辆'
			txtColor.value = 'red'
		}
	}
	// 查询数据
	const getList = async () => {
		const params = {
			PageIndex: 0,
			PageSize: 20
		}
		const ret = await GetVehicleInformationPageList(params)
		if (ret.code === 200) {
			tableList.value = ret.data.records.map((v) => {
				v.statusName =
					v.status == 2 ? `<span style="color:red;">出车</span>` : '<span style="color:#008B45;">空闲</span>'
				return [v.licenseNo, v.vehicleBrand, v.statusName]
			})
			statusFmt(ret.data.records)
			config.data = tableList.value
		}
	}
	// 跳转
	const goMore = () => {
		router.push({ path: '/carKeke/carDue' })
	}
</script>
<style scoped>
	.cms-row {
		display: flex;
		justify-content: space-between;
		margin-top: 6px;
		font-size: 16px;
	}
	.cms-row:hover {
		color: var(--primary-color);
	}
	.cms-title {
		width: 77%;
		cursor: pointer;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	:deep() .dv-scroll-board .header {
		background-color: rgb(250, 250, 250);
		color: black;
		border: 1px solid rgb(240, 240, 240);
		border-radius: 1px;
	}
	:deep().dv-scroll-board .rows {
		color: black;
	}
</style>
