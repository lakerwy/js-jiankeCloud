<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default">
			<el-form-item>
				<el-date-picker
					v-model="form.time"
					type="date"
					size="default"
					:picker-options="pickerOption"
					:clearable="false"
					@change="query"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item label="车牌号码" size="default">
				<el-select v-model="form.licenseNo" placeholder="" clearable filterable @change="query">
					<el-option v-for="item in carAllList" :key="item.id" :label="item.licenseNo" :value="item.licenseNo">
					</el-option>
				</el-select>
			</el-form-item>
		</el-form>
		<el-card class="box-card" v-for="(item, index) in carList" :key="index">
			<div class="clearfix">
				<div flex="">
					<div class="carImage" :class="item.licenseNo"></div>
					<div style="margin: 5px 0 0 15px">
						<div class="car-no">{{ item.licenseNo }}</div>
						<div class="car-no">{{ item.vehicleBrand }}</div>
					</div>
				</div>
			</div>
			<el-popover
				placement="top"
				width="400"
				trigger="hover"
				:disabled="item.preVehicleApplyData && item.preVehicleApplyData.length == 0"
			>
				<el-table :data="item.preVehicleApplyData">
					<el-table-column prop="driver" label="司机" width="70"></el-table-column>
					<el-table-column prop="opt" label="用车人" width="70"></el-table-column>
					<el-table-column prop="predictTransportTime" label="预计开始时间" :formatter="timeFmt" width="110">
						<template #default="scope">
							<div v-if="scope.row.predictTransportTime">
								<el-tag type="success">{{ timeFmt(scope.row.predictTransportTime) }}</el-tag>
							</div>
						</template>
					</el-table-column>
					<el-table-column prop="predictTransportTime" label="预计结束时间" :formatter="timeFmt" width="110">
						<template #default="scope">
							<div v-if="scope.row.predictCarTime">
								<el-tag type="info">{{ timeFmt(scope.row.predictCarTime) }}</el-tag>
							</div>
						</template>
					</el-table-column>
				</el-table>
				<template #reference>
					<div class="item-area">
						<div flex="">
							<div v-for="(i, index) in 24" :key="i">
								<div class="item-box" :class="item.timeRange.includes(index + 1) ? 'active' : ''"></div>
								<div class="item-timeNum">
									{{ index + 1 }}
								</div>
							</div>
						</div>
					</div>
				</template>
			</el-popover>
		</el-card>
	</div>
</template>

<script setup>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import { GetCarPrePageList, GetVehicleInformationList } from '@/api/carKeke'
	import moment from 'moment'
	import _ from 'lodash'
	const form = ref({
		time: new Date(),
		licenseNo: null
	})
	const carAllList = ref([])
	const carList = ref([])
	const pickerOption = ref({
		disabledDate: (time) => {
			return Date.now() - 3600 * 1000 * 24 > time.getTime()
		},
		shortcuts: [
			{
				text: '今天',
				onClick(picker) {
					picker.$emit('pick', new Date())
				}
			}
		]
	})
	async function getCarPrePageList() {
		const params = {
			preDate: moment(form.value.time).format('YYYY-MM-DD HH:mm:ss'),
			licenseNo: form.value.licenseNo,
			size: 20,
			current: 0
		}
		const ret = await GetCarPrePageList(params)
		const carListData = ret.data.records.map((v) => {
			const timeRange = []
			v.preVehicleApplyData.forEach((j) => {
				const { predictTransportTime, predictCarTime } = j
				const todayStart = moment(form.value.time).startOf('day')
				const todayEnd = moment(form.value.time).endOf('day')
				const start = moment(predictTransportTime)
				const end = moment(predictCarTime)
				if (start.isSameOrBefore(todayStart) && end.isSameOrAfter(todayEnd)) {
					timeRange.push(...Array.from({ length: 25 }, (_, i) => i))
					return
				}
				if (start.isSameOrBefore(todayStart) && end.isSameOrBefore(todayEnd)) {
					timeRange.push(...Array.from({ length: end.hours() + 1 }, (_, i) => i))
					return
				}
				if (start.isAfter(todayStart) && end.isBefore(todayEnd)) {
					timeRange.push(...Array.from({ length: end.hours() - start.hours() + 1 }, (_, i) => start.hours() + i))
					return
				}
				if (start.isAfter(todayStart) && end.isSameOrAfter(todayEnd)) {
					timeRange.push(...Array.from({ length: 25 - start.hours() }, (_, i) => start.hours() + i))
					return
				}
			})
			return {
				...v,
				timeRange
			}
		})
		carList.value = carListData
	}
	function timeFmt(cellValue) {
		return moment(cellValue).format('MM-DD HH:mm')
	}
	function query() {
		getCarPrePageList()
	}
	async function getAllCarList() {
		const ret = await GetVehicleInformationList()
		if (ret.code !== 200) {
			ElMessage.warning('请求失败')
		}
		carAllList.value = ret.data
	}
	onMounted(async () => {
		await getCarPrePageList()
		getAllCarList()
	})
</script>

<style lang="scss" scoped>
	.box-card {
		width: 1300px;
		margin-bottom: 20px;
	}
	.car-no {
		line-height: 27px;
	}
	.item-area {
		.item-box {
			margin-right: 2px;
			width: 50px;
			height: 20px;
			background-color: rgb(233, 233, 234);
			border: 1px solid rgb(221, 216, 216);
		}
		.active {
			background-color: rgb(163, 165, 167);
		}
		.item-timeNum {
			font-size: 14px;

			color: rgb(163, 165, 168);
			margin-top: 5px;
		}
	}
	.carImage {
		width: 158px;
		height: 90px;
		background-size: 100% 100%;
	}
	.鄂W9P301 {
		background-image: url('../../assets/carImage/鄂W9P301.png');
	}
	.鄂A2JK01 {
		background-image: url('../../assets/carImage/鄂A2JK01.png');
	}
	.鄂AF5Q33 {
		background-image: url('../../assets/carImage/鄂AF5Q33.png');
	}
	.鄂A0Z83F {
		background-image: url('../../assets/carImage/鄂A·0Z83F.png');
	}
	.鄂A1J759 {
		background-image: url('../../assets/carImage/鄂A1J759.png');
	}
	.鄂A2JK02 {
		background-image: url('../../assets/carImage/鄂A2JK02.png');
	}
	.鄂A6139M {
		background-image: url('../../assets/carImage/鄂A6139M.png');
	}
	.鄂AS69F1 {
		background-image: url('../../assets/carImage/鄂AS69F1.png');
	}
	.鄂A2JK03 {
		background-image: url('../../assets/carImage/鄂A2JK03.png');
	}
	.鄂A4K0S1 {
		background-image: url('../../assets/carImage/鄂A4K0S1.png');
	}
</style>
