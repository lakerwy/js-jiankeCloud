<template>
	<div class="app-container style-fmt">
		<el-form :model="form" ref="form" label-width="80px" inline>
			<el-form-item label="选择时间">
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item label="车牌号码">
				<el-select v-model="form.vehicleId" placeholder="" clearable filterable style="width: 180px">
					<el-option v-for="item in carAllList" :key="item.id" :label="item.licenseNo" :value="item.id"> </el-option>
				</el-select>
			</el-form-item>
			<deptTree ref="deptTree" @setDept="setDept"></deptTree>

			<el-form-item>
				<el-select
					v-model="form.keyWord"
					value-key=""
					placeholder=""
					clearable
					filterable
					disabled
					multiple
					style="width: 300px"
					:collapse-tags="form.keyWord.length > 2"
				>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="openTree"> 选择部门</el-button>
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<div class="totalItems" flex="">
			<div class="totalBox" flex-box="0">
				<div class="item-sub" flex="main:center cross:center">数据统计</div>
				<div class="item-battom" flex="box:mean">
					<div class="item-info" v-for="(item, index) in totalArry" :key="index">
						<div class="item-zlc">{{ item.name }}</div>
						<div class="item-name" :class="item.color">
							{{ tabTotalData[item.value] }}
						</div>
						<div class="item-unit" flex="dir:right box:first">公里</div>
					</div>
				</div>
			</div>
			<PieChart
				flex-box="1"
				height="320px"
				width="100%"
				ref="PieChart"
				:MileagesDatas="pieChartMileagesDatas"
				:TimesDatas="pieChartTimesDatas"
			/>
		</div>

		<h2>用车申请表</h2>
		<el-table :data="tableList" border class="list_table" size="default" height="500px">
			<el-table-column type="index" label="序号" width="60" />
			<el-table-column prop="sn" label="流水号">
				<template #default="scope">
					<div class="sn-Style" @click="openApplyDetail(scope.row.id)">
						{{ scope.row.sn }}
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="vehicle" label="车牌号" />
			<el-table-column prop="driver" label="驾驶员" />
			<el-table-column prop="dept" label="部门" />
			<el-table-column prop="users" label="用车人" />
			<el-table-column prop="startTime" label="用车时间" />
			<el-table-column prop="endTime" label="还车时间" />
			<el-table-column prop="subtotal" label="里程小计(km)" />
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="LCtotal"
			:page-size="size"
			:current-page="page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<h2 style="margin-top: 50px">里程补登表</h2>
		<el-table :data="bdList" border class="list_table" size="default" height="500px">
			<el-table-column type="index" label="序号" width="60" />
			<el-table-column prop="licenseNo" label="车牌号" />
			<el-table-column prop="mileages" label="补登里程(km)" />
			<el-table-column prop="optDate" label="补登日期" />
			<el-table-column prop="reasons" label="补登理由" />
		</el-table>
		<el-drawer title="派车单详情" v-model="drawer" size="20%">
			<el-form :model="useInfo" ref="useForm" inline disabled size="default" label-width="120px">
				<el-form-item label="用车人" prop="users">
					<el-input placeholder="" clearable v-model="useInfo.users"></el-input>
				</el-form-item>
				<el-form-item label="目的地" prop="destination">
					<el-input placeholder="" clearable v-model="useInfo.destination"></el-input>
				</el-form-item>

				<el-form-item label="出发地" prop="startFrom">
					<el-input placeholder="" clearable v-model="useInfo.startFrom"></el-input>
				</el-form-item>

				<el-form-item label="预计用车时间" prop="predictTransportTime">
					<el-date-picker
						type="date"
						placeholder="选择日期时间"
						style="width: 92%"
						v-model="useInfo.predictTransportTime"
					>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="预计还车时间" prop="predictCarTime">
					<el-date-picker type="date" placeholder="选择日期时间" style="width: 92%" v-model="useInfo.predictCarTime">
					</el-date-picker>
				</el-form-item>
				<el-form-item label="所属部门">
					<el-input placeholder="" clearable v-model="useInfo.dept"></el-input>
				</el-form-item>
				<br />
				<el-form-item label="用车事由">
					<el-input placeholder="" clearable v-model="useInfo.carFor"></el-input>
				</el-form-item>
				<el-form-item label="随行人员">
					<el-input placeholder="" clearable v-model="useInfo.retinue"></el-input>
				</el-form-item>
			</el-form>
		</el-drawer>
		<!-- 分页器 -->
		<el-pagination
			:total="total"
			:page-size="size"
			:current-page="page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>

<script>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import PieChart from '../../components/Charts/PieChart.vue'
	import deptTree from '@/components/DeptTree/index.vue'
	import _ from 'lodash'
	import { getDeptUserRole } from '@/api/user'
	import { GetVehicleInformationList, GetDriversList, GetVehicleChart, GetVehicleApplyDetail } from '@/api/carKeke'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { globalStore } from '@/store'
	import { mapActions, mapState } from 'pinia'
	export default {
		components: {
			PieChart,
			deptTree
		},
		data() {
			return {
				form: {
					keyWord: [],
					depts: [],
					vehicleId: null,
					driverUserId: '',
					timeRange: []
				},
				totalArry: [
					{
						name: '用车总里程:',
						value: 'value1',
						color: 'zlc'
					},
					{
						name: '补登总里程:',
						value: 'value2',
						color: 'bd'
					},
					{
						name: '合计总里程:',
						value: 'sumValue',
						color: 'hj'
					}
				],
				drawer: false,
				page: 1,
				size: 10,
				total: 0,
				LCtotal: 0,
				tableList: [],
				bdList: [],
				pieList: [],
				carList: [],
				deptList: [],
				deptInfo: tool.data.get('deptDictionary'),
				useInfo: {},
				tabTotalData: {},
				carAllList: [],
				driverAllList: [],
				pieChartMileagesDatas: [],
				pieChartTimesDatas: []
			}
		},
		async mounted() {
			// await this.getDept()
			this.getAllCarList()
			this.getAllDriverList()
			this.getVehicleChart()
		},
		computed: {
			...mapState(globalStore, ['deptDictionary', 'userDictionary'])
		},
		methods: {
			// ...mapActions(globalStore, ['getDeptDictionary', 'getUserDictionary']),
			query() {
				this.getVehicleChart()
			},
			// async getDept() {
			// 	const ret = await getDeptUserRole({
			// 		IsNeedDept: true
			// 	})
			// 	if (ret.code !== 200) {
			// 		ElMessage.warning('请求失败')
			// 	}
			// 	this.deptList = ret.data.deptZTree
			// 	this.deptInfo = _.keyBy(ret.data.deptZTree, 'id')
			// },
			openApplyDetail(id) {
				this.getVehicleApplyDetail(id)
				this.drawer = true
			},
			async getAllCarList() {
				const ret = await GetVehicleInformationList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.carAllList = ret.data
			},
			async getVehicleApplyDetail(id) {
				const ret = await GetVehicleApplyDetail({ id })
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.useInfo = ret.data
				this.useInfo.dept = this.deptDictionary[this.useInfo.dept]?.name
			},
			async getAllDriverList() {
				const ret = await GetDriversList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.driverAllList = ret.data
			},
			async getVehicleChart() {
				const ret = await GetVehicleChart({
					size: this.size,
					current: this.page,
					vehicleId: this.form.vehicleId,
					driverUserId: this.form.driverUserId,
					startDate:
						this.form.timeRange.length > 0
							? moment(this.form.timeRange[0]).startOf('day').format('YYYY-MM-DD HH:mm:ss')
							: '',
					endDate:
						this.form.timeRange.length > 0
							? moment(this.form.timeRange[1]).endOf('day').format('YYYY-MM-DD HH:mm:ss')
							: '',
					depts: this.form.depts
				})
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.tableList = ret.data.applyResultDto.map((v) => {
					v.dept = this.deptDictionary[v.dept]?.name
					return v
				})
				this.bdList = ret.data.enterResultDto.map((v) => {
					v.optDate = v.optDate ? v.optDate : ''
					return v
				})
				this.pieChartMileagesDatas = ret.data.pieChartMileagesDatas.map((v) => {
					v.name = this.deptInfo[v.name]?.name
					return v
				})
				this.pieChartTimesDatas = ret.data.pieChartTimesDatas.map((v) => {
					v.name = this.deptInfo[v.name]?.name
					return v
				})
				this.tabTotalData = ret.data.tabTotalData
				this.$nextTick(() => {
					this.$refs.PieChart.init()
				})
				this.LCtotal = ret.data.applyResultDto.totalCount
				this.total = ret.data.enterResultDto.totalCount
			},
			openTree() {
				this.$nextTick(() => {
					this.$refs.deptTree.visibleZhuanfa = true
				})
			},
			setDept(val) {
				this.form.depts = val
				this.form.keyWord = []

				val.forEach((item) => {
					this.form.keyWord.push(this.deptDictionary[item].name)
				})
				// this.form.keyWord = _.map(val, 'name')
			},
			sizeChange(e) {
				this.page = 0
				this.size = e
				this.getVehicleChart()
			},
			pageChange(e) {
				this.page = e
				this.getVehicleChart()
			},
			reset() {
				this.form = {
					keyWord: '',
					depts: [],
					vehicleId: null,
					driverUserId: '',
					timeRange: []
				}
				this.page = 0
				this.size = 10
				this.getVehicleChart()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.totalItems {
		display: flex;
		// justify-content: space-between;
	}
	.totalBox {
		width: 299px;
		height: 137px;
		background: rgba(247, 247, 247, 0.03);
		// border: 1px solid #ececec;
		.item-sub {
			width: 299px;
			height: 33px;
			line-height: 12px;
			background: #324965;
			font-size: 14px;
			font-family: PingFang SC;
			font-weight: bold;
			color: #ffffff;
		}
		.item-battom {
			.item-info {
				padding: 8px 8px 25px 11px;
				border: 1px solid #817b7b;
				height: 104px;
				// max-height: 104px;
				.item-zlc {
					font-size: 12px;
					font-family: PingFang SC;
					font-weight: 400;
					color: #333333;
				}
				.item-name {
					margin: 5px 14px 5px 10px;
					font-size: 21px;
					font-family: PingFang SC;
					font-weight: bold;
				}
				.zlc {
					color: #2094ff;
				}
				.bd {
					color: #999999;
				}
				.hj {
					color: #1ad06a;
				}
				.item-unit {
					font-size: 10px;
					font-family: PingFang SC;
					font-weight: 400;
					color: #333333;
				}
			}
			.item-info:first-child {
				border-right: none;
			}
			.item-info:nth-child(2) {
				border-right: none;
			}
		}
	}
	.car-icon {
		width: 16px;
		height: 16px;
		display: inline-block;
		background-size: 100% 100%;
		margin: 15px 5px 0 0;
	}
</style>
