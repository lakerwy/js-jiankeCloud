<template>
	<div class="app-container style-fmt">
		<el-form ref="form" label-width="80px" inline>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入流水号或车牌号码"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="resetInfo">重置</el-button>
				<!-- <el-button type="primary" @click="addCost">费用登记</el-button> -->
				<!-- <el-button type="primary" @click="toExcel">导出Excel</el-button> -->
			</el-form-item>
		</el-form>
		<el-table :data="costList" border class="list_table">
			<el-table-column prop="sn" label="流水号">
				<template #default="scope">
					<div class="sn-Style" @click="edit(scope.row, 'show')">
						{{ scope.row.sn }}
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="licenseNo" label="车牌号码" />
			<el-table-column prop="type" label="费用类别" :formatter="typeFmt" />
			<el-table-column prop="chargeDate" label="费用日期" />
			<el-table-column prop="opt" label="登记人" />
			<el-table-column prop="optDate" label="登记日期" />
			<el-table-column label="操作">
				<template #default="scope">
					<!-- <el-button size="default" type="primary" @click="edit(scope.row)" class="op_button_css">编辑</el-button> -->
					<el-button size="default" type="primary" @click="del(scope.row)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-drawer v-model="costDialogVisible" @close="resetCostInfo" :withHeader="false" size="20%">
			<el-form :model="costInfo" inline ref="costForm" :rules="costRules" :disabled="isShow" size="default">
				<div class="top">
					<h2>车辆费用登记</h2>
					<!-- <div class="top-area">
            <div class="top-txt">登记人:{{ userName }}</div>
            <div class="top-txt">登记日期:{{ costInfo.optDate }}</div>
            <div class="top-txt">SN:{{ costInfo.sn }}</div>
          </div> -->
				</div>
				<div class="car-line" />
				<el-form-item label="车牌号码" size="default" prop="licenseNo">
					<el-select
						v-model="costInfo.licenseNo"
						placeholder=""
						clearable
						filterable
						value-key="id"
						@change="setLicenseNo"
					>
						<el-option v-for="item in carAllList" :key="item.id" :label="item.licenseNo" :value="item"> </el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="费用类别" size="default" prop="type">
					<el-select v-model="costInfo.type" placeholder="" clearable filterable>
						<el-option v-for="item in costItemOptions" :key="item.value" :label="item.label" :value="item.value">
						</el-option>
					</el-select>
				</el-form-item>

				<el-form-item label="经办人" size="default">
					<el-input placeholder="" size="default" clearable v-model="costInfo.operator"></el-input>
				</el-form-item>

				<el-form-item size="default">
					<el-button icon="el-icon-search" round type="primary" @click="departVisible = true"></el-button>
				</el-form-item>
				<el-form-item label="费用日期" size="default" prop="chargeDate">
					<el-date-picker v-model="costInfo.chargeDate" type="date" placeholder="选择日期"> </el-date-picker>
				</el-form-item>
				<el-dialog v-model="departVisible" :append-to-body="false" :modal="false" width="60%">
					<UserTree @getManager="setManager"></UserTree>
				</el-dialog>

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
				<el-form-item label="票据附件" size="default">
					<XnNewUpload
						@success="
							(val) => {
								setAttachments(val, 'attachments')
							}
						"
						:fileIds="costInfo.attachments"
					></XnNewUpload>
				</el-form-item>
				<br />
				<el-form-item style="float: right">
					<el-button type="primary" @click="saveCostInfo">保存</el-button>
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
	import { AddVehicleFees } from '@/api/carKeke'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import UserTree from '@/components/UserTree/index.vue'
	import { costType, costItems, costItemFmts, roadType } from '../../utils/carConstants'
	import moment from 'moment'
	import { globalStore } from '@/store'
	import {
		GetVehicleInformationList,
		GetVehicleFeesPageList,
		DeleteVehicleFees,
		UpdateVehicleFees
	} from '@/api/carKeke'
	import { mapState } from 'pinia'
	export default {
		data() {
			return {
				form: {
					keyWord: null
				},
				isShow: false,
				costDialogVisible: false,
				departVisible: false,
				roadType,
				costInfo: {
					licenseNo: null,
					vehicleId: null,
					type: costItems.WEIXIU,
					operator: null,
					chargeDate: null,
					maintenanceUnit: null,
					fee: null,
					maintenanceContents: null,
					unkeepUnit: null,
					unkeepFee: null,
					checkCode: null,
					unkeepContents: null,
					insuredUnit: null,
					insuranceFee: null,
					dueTime: moment().format('YYYY-MM-DD'),
					note: null,
					annualUnit: null,
					annualFee: null,
					note1: null,
					photo: null,
					park: null,
					parkingFee: null,
					payMethod: null,
					feePeriod: null,
					note2: null,
					roadToll: 1,
					roadFee: null,
					feePeriod1: null,
					note3: null,
					feeName: null,
					amount: null,
					feePeriod2: null,
					note4: null,
					opt: null,
					optDate: null,
					sn: null
				},
				costItems,
				costList: [],
				carAllList: [],
				costRules: {
					licenseNo: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					type: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					chargeDate: [{ required: true, message: '请补全必填项', trigger: 'blur' }]
				},
				costOptions: [
					{
						label: '维修',
						value: costType.REPAIR
					},
					{
						label: '保养',
						value: costType.MAINTANIN
					},
					{
						label: '保险',
						value: costType.INSURANCE
					},
					{
						label: '年审',
						value: costType.ANNUAL
					},
					{
						label: '其他',
						value: costType.OTHER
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
				userName: null,
				page: 1,
				size: 10,
				total: 0
			}
		},
		computed: {
			...mapState(globalStore, ['userInfo'])
		},
		created() {
			this.userName = this.userInfo.userName
		},
		mounted() {
			this.getAllCarList()
			this.getCostList()
		},
		components: {
			UserTree
		},
		methods: {
			addCost() {
				this.costDialogVisible = true
			},
			setManager(data) {
				this.costInfo.operator = data[0]
				this.departVisible = false
			},
			// setUrl(obj) {
			// 	this.costInfo.attachments = JSON.stringify(obj)
			// },
			setAttachments(val, refName) {
				this.costInfo[`${refName}`] = val
			},
			async getCostList() {
				const ret = await GetVehicleFeesPageList({
					size: this.size,
					current: this.page,
					searchKey: this.form.keyWord
				})
				if (ret.code !== 200) {
					return ElMessage.warning('请求失败')
				}
				this.costList = ret.data.records
				this.total = ret.data.total
				this.costList = this.costList.map((v) => {
					v.optDate = v.optDate ? moment(v.optDate).format('YYYY-MM-DD') : ''
					v.chargeDate = v.chargeDate ? moment(v.chargeDate).format('YYYY-MM-DD') : ''
					return v
				})
			},
			async saveCostInfo() {
				this.$refs['costForm'].validate(async (valid) => {
					if (!valid) {
						return
					}
					if (!this.costInfo.id) {
						this.costInfo.sn = 'FE' + new Date().getTime()
						this.costInfo.optDate = moment().format('YYYY-MM-DD')
						this.costInfo.opt = this.userName
					}
					const ret = this.costInfo.id ? await UpdateVehicleFees(this.costInfo) : await AddVehicleFees(this.costInfo)
					if (ret.code !== 200) {
						ElMessage.warning('请求失败')
					}
					ElMessage.success('操作成功')
					this.costDialogVisible = false
					this.getCostList()
					this.resetCostInfo()
				})
			},
			async getAllCarList() {
				const ret = await GetVehicleInformationList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.carAllList = ret.data
			},
			typeFmt(row, column, cellValue, index) {
				return costItemFmts[cellValue]
			},
			edit(row, type) {
				if (type) {
					this.isShow = true
				}
				this.costInfo = { ...row }
				this.costDialogVisible = true
				this.$nextTick(() => {})
			},
			setLicenseNo(item) {
				this.costInfo.licenseNo = item.licenseNo
				this.costInfo.vehicleId = item.id
			},
			//Excel导出函数
			async toExcel() {
				this.expList = this.costList
				const tHeader = ['流水号', '车牌号码', '费用类别', '经办人', '费用日期', '登记人', '登记日期']
				const filterVal = ['id', 'licenseNo', 'type', 'operator', 'chargeDate', 'opt', 'optDate']
				const dictMap = {
					type: this.typeFmt
				}
				const data = this.expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
				export_json_to_excel({
					header: tHeader,
					data,
					filename: `Excel-${moment().format('YYYYMMDD')}`
				})
			},
			query() {
				this.page = 1
				this.getCostList()
			},
			resetInfo() {
				this.form.keyWord = ''
				this.page = 1
				this.getCostList()
			},
			async del(row) {
				try {
					await ElMessageBox.confirm('确定删除吗?', '提示', {
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}).then(async () => {
						const ret = await DeleteVehicleFees([{ id: row.id }])
						if (ret.code == 200) {
							Swall('success', '操作成功')
							this.getCostList()
						} else {
							Swall('error', ret.data.message)
						}
					})
				} catch (error) {
					if (error === 'cancel') {
						ElMessage.warning('已取消操作')
					}
				}
			},
			resetCostInfo() {
				this.isShow = false
				Object.keys(this.costInfo).forEach((key) => {
					if (key == 'type') {
						this.costInfo[key] = 1
					} else if (key == 'id') {
						this.costInfo[key] = 0
					} else {
						this.costInfo[key] = null
					}
				})
			},
			sizeChange(e) {
				this.page = 0
				this.size = e
				this.getCostList()
			},
			pageChange(e) {
				this.page = e
				this.getCostList()
			}
		}
	}
</script>

<style></style>
