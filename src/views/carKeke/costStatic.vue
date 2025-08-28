<template>
	<div class="app-container style-fmt">
		<el-form :model="form" ref="form" label-width="80px" inline>
			<el-form-item label="选择时间" size="default">
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item label="车牌号码" size="default">
				<el-select v-model="form.vehicleId" placeholder="" clearable filterable style="width: 180px">
					<el-option v-for="item in carAllList" :key="item.id" :label="item.licenseNo" :value="item.id"> </el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="费用类别" size="default" prop="type">
				<el-select v-model="form.costType" placeholder="" filterable>
					<el-option v-for="item in costItemOptions" :key="item.value" :label="item.label" :value="item.value">
					</el-option>
				</el-select>
			</el-form-item>

			<el-form-item size="default">
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<div class="totalItems" style="margin-top: 20px">
			<div class="totalBox">
				<div class="item-sub" flex="main:center cross:center">数据统计</div>
				<div class="item-battom" flex="box:mean">
					<div class="item-info" v-for="(item, index) in totalArry" :key="index">
						<div class="item-zlc">{{ item.name }}</div>
						<div class="item-name" :class="item.color">
							{{ tabTotalData[item.value] }}
						</div>
						<div class="item-unit" flex="dir:right box:first">元</div>
					</div>
				</div>
			</div>

			<CostPieChart height="350px" width="100%" ref="PieChart1" :dataInfo="pieChartCarDatas" :idName="'Car'" />

			<CostPieChart height="350px" width="100%" ref="PieChart2" :dataInfo="pieChartFeeDatas" :idName="'Fee'" />
		</div>
		<h2>用车费用表</h2>
		<el-table :data="tableList" border class="list_table" size="default">
			<el-table-column type="index" label="序号" width="60" />
			<el-table-column prop="sn" label="流水号">
				<template #default="scope">
					<div class="sn-Style" @click="openCostDetail(scope.row.id)">
						{{ scope.row.sn }}
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="licenseNo" label="车牌号码" />
			<el-table-column prop="type" label="费用类别" :formatter="typeFmt" />
			<el-table-column prop="operator" label="经办人" />
			<el-table-column prop="chargeDate" label="费用日期" />
			<el-table-column prop="opt" label="登记人" />
			<el-table-column prop="optDate" label="登记日期" />
		</el-table>
		<!-- 分页器 -->
		<el-pagination :total="FYtotal" layout="total" />
		<h2 style="margin-top: 50px">费用补登表</h2>
		<el-table :data="bdList" border class="list_table" size="default">
			<el-table-column type="index" label="序号" width="60" />
			<el-table-column prop="licenseNo" label="车牌号" />
			<el-table-column prop="amt" label="补登金额(元)" />
			<el-table-column prop="optDate" label="补登日期" />
			<el-table-column prop="reasons" label="补登理由" />
		</el-table>
		<el-drawer title="费用单详情" v-model="drawer">
			<el-form :model="costInfo" inline disabled size="default" label-width="120px">
				<el-form-item label="车牌号码" size="default" prop="licenseNo">
					<el-input v-model="costInfo.licenseNo" placeholder="" size="default" clearable></el-input>
				</el-form-item>
				<el-form-item label="费用类别" size="default" prop="type">
					<el-input v-model="costInfo.costType" placeholder="" size="default" clearable></el-input>
				</el-form-item>
				<el-form-item label="经办人" size="default">
					<el-input placeholder="" size="default" clearable v-model="costInfo.operator"></el-input>
				</el-form-item>
				<el-form-item label="费用日期" size="default" prop="chargeDate">
					<el-date-picker v-model="costInfo.chargeDate" type="date" placeholder="选择日期" style="width: 92%">
					</el-date-picker>
				</el-form-item>
				<!-- 维修 -->
				<div v-if="costInfo.type == costItems.WEIXIU">
					<el-form-item label="维修单位" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.maintenanceUnit"></el-input>
					</el-form-item>
					<el-form-item label="维修费用" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.fee"></el-input>
					</el-form-item>
					<el-form-item label="维修内容" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.maintenanceContents"></el-input>
					</el-form-item>
					<el-form-item label="止码" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.checkCode"></el-input>
					</el-form-item>
				</div>
				<!-- 保养 -->
				<div v-if="costInfo.type == costItems.BAOYANG">
					<el-form-item label="保养单位" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.unkeepUnit"></el-input>
					</el-form-item>
					<el-form-item label="保养费用" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.unkeepFee"></el-input>
					</el-form-item>
					<el-form-item label="止码" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.checkCode"></el-input>
					</el-form-item>
					<el-form-item label="保养内容" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.unkeepContents"></el-input>
					</el-form-item>
				</div>
				<!-- 保险 -->
				<div v-if="costInfo.type == costItems.BAOXIAN">
					<el-form-item label="承保单位" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.insuredUnit"></el-input>
					</el-form-item>
					<el-form-item label="保险费用" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.insuranceFee"></el-input>
					</el-form-item>

					<el-form-item label="到期时间" size="default">
						<el-date-picker v-model="costInfo.dueTime" type="date" placeholder="选择日期" style="width: 92%">
						</el-date-picker>
					</el-form-item>
					<el-form-item label="备注" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.note"></el-input>
					</el-form-item>
				</div>
				<!-- 年审 -->
				<div v-if="costInfo.type == costItems.NIANSHEN">
					<el-form-item label="年审单位" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.annualUnit"></el-input>
					</el-form-item>
					<el-form-item label="年审费用" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.annualFee"></el-input>
					</el-form-item>
					<el-form-item label="备注" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.note1"></el-input>
					</el-form-item>
				</div>
				<!-- 停车费 -->
				<div v-if="costInfo.type == costItems.PARK">
					<el-form-item label="停车场" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.park"></el-input>
					</el-form-item>
					<el-form-item label="停车费用" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.parkingFee"></el-input>
					</el-form-item>
					<el-form-item label="缴费方式" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.payMethod"></el-input>
					</el-form-item>
					<el-form-item label="费用期间" prop="feePeriod">
						<el-date-picker style="width: 100%" v-model="costInfo.feePeriod" type="date" placeholder="选择日期">
						</el-date-picker>
					</el-form-item>
					<el-form-item label="备注" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.note2"></el-input>
					</el-form-item>
				</div>
				<!-- 过路费/ETC -->
				<div v-if="costInfo.type == costItems.ETC">
					<el-form-item label="过路费" size="default">
						<el-radio-group v-model="costInfo.roadToll">
							<el-radio :label="roadType.CASH">单次现金</el-radio>
							<el-radio :label="roadType.AUTO">ETC后付费</el-radio>
							<el-radio :label="roadType.DEPOSIT">ETC押金</el-radio>
						</el-radio-group>
					</el-form-item>
					<br />
					<el-form-item label="费用" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.roadFee"></el-input>
					</el-form-item>
					<el-form-item label="缴费方式" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.feePeriod1"></el-input>
					</el-form-item>
					<el-form-item label="备注" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.note3"></el-input>
					</el-form-item>
				</div>
				<!-- 其他 -->
				<div v-if="costInfo.type == costItems.OTHER">
					<el-form-item label="费用名称" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.feeName"></el-input>
					</el-form-item>
					<el-form-item label="金额" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.amount"></el-input>
					</el-form-item>
					<el-form-item label="缴费方式" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.feePeriod2"></el-input>
					</el-form-item>
					<el-form-item label="备注" size="default">
						<el-input placeholder="" size="default" clearable v-model="costInfo.note4"></el-input>
					</el-form-item>
				</div>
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
	import CostPieChart from '../../components/Charts/CostPieChart.vue'
	import { costItems, costItemFmts } from '../../utils/carConstants'
	import { GetVehicleInformationList, GetFeeChart, GetVehicleFeesDetail } from '@/api/carKeke'
	import moment from 'moment'
	import _ from 'lodash'
	export default {
		components: {
			CostPieChart
		},
		data() {
			return {
				form: {
					keyWord: [],
					depts: [],
					vehicleId: null,
					driverUserId: '',
					timeRange: [],
					costType: undefined
				},
				totalArry: [
					{
						name: '用车总费用:',
						value: 'value1',
						color: 'zlc'
					},
					{
						name: '补登总费用:',
						value: 'value2',
						color: 'bd'
					},
					{
						name: '合计总费用:',
						value: 'sumValue',
						color: 'hj'
					}
				],
				costItemOptions: [
					{
						label: '维修',
						value: costItems.WEIXIU
					},
					{
						label: '保养',
						value: costItems.BAOYANG
					},
					{
						label: '保险',
						value: costItems.BAOXIAN
					},
					{
						label: '年审',
						value: costItems.NIANSHEN
					},
					{
						label: '停车费',
						value: costItems.PARK
					},
					{
						label: 'ETC',
						value: costItems.ETC
					},
					{
						label: '其他',
						value: costItems.OTHER
					}
				],
				costItems,
				costInfo: {},
				page: 1,
				size: 10,
				total: 0,
				FYtotal: 0,
				drawer: false,
				tableList: [],
				bdList: [],
				pieList: [],
				carList: [],
				deptList: [],
				carInfo: {},
				tabTotalData: {},
				carAllList: [],
				driverAllList: [],
				pieChartCarDatas: [],
				pieChartFeeDatas: []
			}
		},
		async mounted() {
			this.getAllCarList()
			this.getVehicleChart()
		},
		methods: {
			query() {
				this.getVehicleChart()
			},
			async getAllCarList() {
				const ret = await GetVehicleInformationList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.carAllList = ret.data
				this.carInfo = _.keyBy(ret.data, 'id')
			},
			openCostDetail(id) {
				this.getVehicleFeesDetail(id)
				this.drawer = true
			},
			async getVehicleFeesDetail(id) {
				const ret = await GetVehicleFeesDetail({ id })
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.costInfo = ret.data
				this.costInfo.costType = costItemFmts[this.costInfo.type]
			},
			async getVehicleChart() {
				const ret = await GetFeeChart({
					size: this.size,
					current: this.page,
					vehicleId: this.form.vehicleId,
					feeTypes: this.form.costType,
					startDate:
						this.form.timeRange.length > 0
							? moment(this.form.timeRange[0]).startOf('day').format('YYYY-MM-DD HH:mm:ss')
							: '',
					endDate:
						this.form.timeRange.length > 0
							? moment(this.form.timeRange[1]).endOf('day').format('YYYY-MM-DD HH:mm:ss')
							: ''
				})
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.tableList = ret.data.feeResultDto.map((v) => {
					return v
				})
				this.bdList = ret.data.enterResultDto.map((v) => {
					return v
				})
				this.pieChartCarDatas = ret.data.pieChartCarDatas.map((v) => {
					v.name = this.carInfo[v.name]?.licenseNo
					return v
				})
				this.pieChartFeeDatas = ret.data.pieChartFeeDatas.map((v) => {
					v.name = costItemFmts[v.name]
					return v
				})
				this.tabTotalData = ret.data.tabTotalData
				this.$nextTick(() => {
					this.$refs.PieChart1.init()
					this.$refs.PieChart2.init()
				})
				this.total = ret.data.enterResultDto.length
				this.FYtotal = ret.data.feeResultDto.length
			},
			openTree() {
				this.$nextTick(() => {
					this.$refs.deptTree.visibleZhuanfa = true
				})
			},
			typeFmt(row, column, cellValue, index) {
				return costItemFmts[cellValue]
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
	.totalDetail {
		margin-top: 15px;
	}
	.totalBox {
		width: 299px;
		height: 137px;
		background: rgba(247, 247, 247, 0.03);
		// border: 1px solid #ececec;
		.item-sub {
			width: 299px;
			height: 33px;
			line-height: 14px;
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
</style>
