<template>
	<div class="app-container style-fmt">
		<el-form :model="form" ref="form" label-width="80px" inline>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入驾驶员姓名" clearable></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="resetInfo">重置</el-button>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="addDriver">添加</el-button>
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
			</el-form-item>
		</el-form>
		<el-table :data="driverList" border class="list_table" @row-dblclick="(row) => edit(row)">
			<!-- <el-table-column prop="sn" label="流水号" /> -->
			<el-table-column type="index" label="序号" />
			<el-table-column prop="name" label="姓名" />
			<el-table-column prop="licenseType" label="驾照类别" :formatter="licenseTypeFmt" />
			<el-table-column prop="drivingYears" label="驾龄" />
			<el-table-column prop="dispatchType" label="派遣类别" />
			<el-table-column prop="status" label="状态" :formatter="statusFmt" />
			<el-table-column prop="memo" label="备注" />
			<el-table-column label="操作">
				<template #default="scope">
					<el-button size="default" type="primary" @click="edit(scope.row)" class="op_button_css">编辑</el-button>
					<el-button type="primary" size="default" class="op_button_css" @click="addBreak(scope.row)"
						>违章登记</el-button
					>
					<el-button size="default" type="primary" @click="del(scope.row)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>

		<!-- 编辑驾驶员 -->
		<el-drawer v-model="dialogVisible" @close="reset" size="20%" :with-header="false">
			<el-form style="padding: 30px" :model="driverInfo" ref="driverForm" :rules="driverRules" size="default">
				<div class="top">
					<h2>驾驶员信息</h2>
					<div class="line" />
					<!-- <div class="snStyle">编号:{{ driverInfo.sn }}</div> -->
				</div>
				<el-form-item label="姓名" size="default" prop="name">
					<el-select
						v-model="driverInfo.name"
						placeholder=""
						clearable
						filterable
						value-key="id"
						@change="setLicenseNo"
					>
						<el-option v-for="item in userList" :key="item.id" :label="item.name" :value="item"> </el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="类别" size="default" prop="licenseType">
					<el-select v-model="driverInfo.licenseType" value-key="" placeholder="" clearable filterable>
						<el-option v-for="item in cardOptions" :key="item.value" :label="item.label" :value="item.value">
						</el-option>
					</el-select>
				</el-form-item>

				<el-form-item label="状态" size="default" prop="status">
					<el-select v-model="driverInfo.status" value-key="" placeholder="" clearable filterable>
						<el-option v-for="item in driverOptions" :key="item.value" :label="item.label" :value="item.value">
						</el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="驾龄" size="default" prop="drivingYears">
					<el-input placeholder="" size="default" clearable v-model="driverInfo.drivingYears" style="width: 205px"
						><template #append>年</template></el-input
					>
				</el-form-item>
				<el-form-item label="派遣类型" size="default" prop="dispatchType">
					<el-select v-model="driverInfo.dispatchType" clearable>
						<el-option value="公派"></el-option>
						<el-option value="私派"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="备注" size="default">
					<el-input
						type="textarea"
						rows="2"
						placeholder=""
						size="default"
						clearable
						v-model="driverInfo.memo"
					></el-input>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="saveDriver" style="margin-left: 250px">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>
		<el-drawer v-model="breakDialogVisible" :withHeader="false" size="24%">
			<el-form :model="breakInfo" ref="breakForm" inline :rules="breakRules" size="default" label-width="90px">
				<div class="top">
					<h2>违章登记</h2>

					<!-- <div class="snStyle">编号:{{ breakInfo.sn }}</div> -->
				</div>
				<div class="car-line" />
				<el-form-item label="司机姓名" size="default">
					<el-input placeholder="" size="default" clearable v-model="breakInfo.name" disabled></el-input>
				</el-form-item>
				<el-form-item label="违章车辆" size="default">
					<el-select v-model="breakInfo.vehicle" placeholder="" clearable filterable style="width: 100%">
						<el-option v-for="item in carAllList" :key="item.id" :label="item.licenseNo" :value="item.licenseNo">
						</el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="违章时间" prop="breakTime">
					<el-date-picker
						v-model="breakInfo.breakTime"
						type="date"
						value-format="YYYY-MM-DD HH:mm:ss"
						placeholder="选择日期"
						style="width: 200px"
					>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="罚款金额">
					<el-input placeholder="" clearable v-model="breakInfo.forfeit"></el-input>
				</el-form-item>
				<el-form-item label="决定书编号" size="default">
					<el-input placeholder="" size="default" clearable v-model="breakInfo.decisionNo"></el-input>
				</el-form-item>
				<el-form-item label="记分" size="default">
					<el-input placeholder="" size="default" clearable v-model="breakInfo.score"></el-input>
				</el-form-item>
				<el-form-item label="状态" size="default" prop="status">
					<el-select v-model="breakInfo.status" placeholder="" clearable filterable>
						<el-option v-for="item in breakOptions" :key="item.value" :label="item.label" :value="item.value">
						</el-option>
					</el-select>
				</el-form-item>

				<el-form-item label="备注">
					<el-input placeholder="" clearable v-model="breakInfo.note" type="textarea" :rows="2"></el-input>
				</el-form-item>
				<br />
				<el-form-item style="float: right">
					<el-button type="primary" @click="saveBreak">保存</el-button>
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
	import { cardType, driverStatus, cardTypeFmts, statusFmts } from '@/utils/carConstants'
	import {
		GetDriversPageList,
		AddDrivers,
		DeleteDrivers,
		UpdateDrivers,
		AddDriverBreaks,
		GetVehicleInformationList
	} from '@/api/carKeke'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import { globalStore } from '@/store'
	import { mapActions } from 'pinia'
	import { mapState } from 'pinia'
	export default {
		name: 'Users',
		data() {
			return {
				form: {
					keyWord: null
				},
				driverInfo: {
					name: null,
					licenseType: null,
					drivingYears: null,
					status: null,
					dispatchType: null,
					sn: null
				},
				breakInfo: {
					name: null,
					vehicle: null,
					breakTime: null,
					score: null,
					forfeit: null,
					decisionNo: null,
					status: null,
					note: null,
					sn: null
				},
				driverRules: {
					name: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					licenseType: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					drivingYears: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					status: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					dispatchType: [{ required: true, message: '请补全必填项', trigger: 'blur' }]
				},
				breakRules: {
					breakTime: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					status: [{ required: true, message: '请补全必填项', trigger: 'blur' }]
				},
				cardOptions: [
					{
						label: 'A1',
						value: cardType.A1
					},
					{
						label: 'A2',
						value: cardType.A2
					},
					{
						label: 'A3',
						value: cardType.A3
					},
					{
						label: 'B1',
						value: cardType.B1
					},
					{
						label: 'B2',
						value: cardType.B2
					},
					{
						label: 'C1',
						value: cardType.C1
					},
					{
						label: 'C2',
						value: cardType.C2
					}
				],
				driverOptions: [
					{
						label: '空闲',
						value: driverStatus.FREE
					},
					{
						label: '出车',
						value: driverStatus.OUT
					},
					{
						label: '请假',
						value: driverStatus.LEAVE
					},
					{
						label: '离职',
						value: driverStatus.QUIT
					}
				],
				breakOptions: [
					{
						label: '未处理',
						value: 1
					},
					{
						label: '已处理',
						value: 2
					}
				],
				page: 1,
				size: 10,
				total: 0,
				driverList: [],
				carAllList: [],
				userList: [],
				dialogVisible: false,
				breakDialogVisible: false
			}
		},
		computed: {
			...mapState(globalStore, ['userDictionary'])
		},
		async mounted() {
			this.getDriverList()
			this.getAllCarList()
			this.userList = this.userDictionary
		},
		methods: {
			addDriver() {
				this.dialogVisible = true
			},
			addBreak(row) {
				// this.breakInfo.id = row.id
				this.breakInfo.name = row.name
				this.breakDialogVisible = true
			},
			async getAllCarList() {
				const ret = await GetVehicleInformationList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.carAllList = ret.data
			},
			query() {
				this.page = 1
				this.getDriverList()
			},
			resetInfo() {
				this.form.keyWord = null
				this.page = 1
				this.getDriverList()
			},
			async saveBreak() {
				this.$refs['breakForm'].validate(async (valid) => {
					if (!valid) {
						return
					}
					this.breakInfo.sn = 'WZ' + new Date().getTime()
					const ret = await AddDriverBreaks(this.breakInfo)
					if (ret.code !== 200) {
						ElMessage.warning('请求失败')
					}
					ElMessage.success('操作成功')
					this.breakDialogVisible = false
					this.resetBreakInfo()
				})
			},
			async getDriverList() {
				const ret = await GetDriversPageList({
					size: this.size,
					current: this.page,
					name: this.form.keyWord
				})
				if (ret.code !== 200) {
					return ElMessage.warning('请求失败')
				}
				this.driverList = ret.data.records
				this.total = ret.data.total
			},
			setLicenseNo(item) {
				this.driverInfo.name = item.name
				this.driverInfo.driverUserId = item.id
			},
			async saveDriver() {
				this.$refs['driverForm'].validate(async (valid) => {
					if (!valid) {
						return
					}
					if (!this.driverInfo.id) {
						this.driverInfo.sn = 'JSY' + new Date().getTime()
					}
					const ret = this.driverInfo.id ? await UpdateDrivers(this.driverInfo) : await AddDrivers(this.driverInfo)
					if (ret.code !== 200) {
						ElMessage.warning('请求失败')
					}

					ElMessage.success('操作成功')
					this.getDriverList()
					this.dialogVisible = false
					this.reset()
				})
			},
			licenseTypeFmt(row, column, cellValue, index) {
				return cardTypeFmts[cellValue]
			},
			statusFmt(row, column, cellValue, index) {
				return statusFmts[cellValue]
			},
			edit(row) {
				this.driverInfo = { ...row }
				console.log(this.driverInfo, 'driverInfo')
				this.dialogVisible = true
			},
			async del(row) {
				try {
					await ElMessageBox.confirm('确定删除吗?', '提示', {
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}).then(async () => {
						const ret = await DeleteDrivers([{ id: row.id }])
						if (ret.code == 200) {
							Swall('success', '操作成功')
							this.getDriverList()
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
			//Excel导出函数
			async toExcel() {
				this.expList = this.carList
				const tHeader = ['姓名', '驾龄', '状态']
				const filterVal = ['name', 'drivingYears', 'status']
				const dictMap = {
					status: this.statusFmt
				}
				const data = this.expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
				export_json_to_excel({
					header: tHeader,
					data,
					filename: `Excel-${moment().format('YYYYMMDD')}`
				})
			},
			reset() {
				Object.keys(this.driverInfo).forEach((key) => {
					if (key == 'id') {
						this.driverInfo[key] = undefined
					} else {
						this.driverInfo[key] = null
					}
				})
			},
			resetBreakInfo() {
				Object.keys(this.breakInfo).forEach((key) => {
					this.breakInfo[key] = null
				})
			},
			sizeChange(e) {
				this.page = 0
				this.size = e
				this.getDriverList()
			},
			pageChange(e) {
				this.page = e
				this.getDriverList()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.line {
		border-bottom: 3px solid #5f9ea0;
		margin-bottom: 10px;
		margin-top: -5px;
	}
</style>
