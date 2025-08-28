<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="" size="default">
				<el-input v-model="form.keyWord" clearable placeholder="请输入车牌号"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<!--				<el-button type="primary" @click="toExcel">导出Excel</el-button>-->
			</el-form-item>
		</el-form>
		<el-table class="list_table" :data="tableList" border @row-dblclick="(row) => toEdit(row, 'see')">
			<el-table-column label="序号" type="index" align="center" width="70"> </el-table-column>
			<el-table-column v-for="(item, index) in Columuns" v-bind="item" show-overflow-tooltip :key="index">
			</el-table-column>
			<el-table-column label="车辆状态">
				<template #default="scope">
					<el-tag size="small" effect="plain" :type="CarStatusTag(scope.row.status)">{{
						carStatusFmts[scope.row.status] || '其他'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="备注" prop="memo"></el-table-column>
			<el-table-column label="操作" width="140" align="center" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
	<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo">
		<JkFormArea
			title="车辆信息"
			type="work"
			:sn="formData.sn"
			:disabled="actionType == 'see'"
			@save="save"
			v-model="actionType"
		>
			<h4>车辆信息</h4>
			<jk-form>
				<tr>
					<jk-form-item label="车牌号码" required>
						<el-input placeholder="" v-model="formData.licenseNo"></el-input>
					</jk-form-item>
					<jk-form-item label="品牌型号">
						<el-input placeholder="" v-model="formData.vehicleBrand"></el-input>
					</jk-form-item>
					<jk-form-item label="车辆类型">
						<el-select placeholder="" filterable v-model="formData.vehicleType">
							<el-option v-for="item in carOptions" :key="item.value" :label="item.label" :value="item.value">
							</el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="上次保养日期" required>
						<el-date-picker
							style="width: 100%"
							v-model="formData.maintenanceDate"
							value-format="YYYY-MM-DD HH:mm:ss"
							type="date"
							placeholder="选择日期"
						>
						</el-date-picker>
					</jk-form-item>
					<jk-form-item label="乘坐人数" required>
						<el-input placeholder="" v-model="formData.seats"></el-input>
					</jk-form-item>
					<jk-form-item label="排量(L)">
						<el-input placeholder="" v-model="formData.cc"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="车身颜色">
						<el-input placeholder="" v-model="formData.color"></el-input>
					</jk-form-item>
					<jk-form-item label="年审到期日" required>
						<el-date-picker
							style="width: 100%"
							v-model="formData.yearAuditDate"
							value-format="YYYY-MM-DD HH:mm:ss"
							type="date"
							placeholder="选择日期"
						>
						</el-date-picker>
					</jk-form-item>
					<jk-form-item label="购置日期" required>
						<el-date-picker
							style="width: 100%"
							v-model="formData.purchaseTime"
							value-format="YYYY-MM-DD HH:mm:ss"
							type="date"
							placeholder="选择日期"
						>
						</el-date-picker>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="购置价格" required>
						<el-input placeholder="" v-model="formData.purchasePrice"></el-input>
					</jk-form-item>
					<jk-form-item label="适用燃油标号">
						<el-select v-model="formData.fuel" placeholder="" filterable>
							<el-option v-for="item in oilOptions" :key="item.value" :label="item.label" :value="item.value">
							</el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="总加油量" required>
						<el-input placeholder="" v-model="formData.totalOilFuel"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="油卡号码" required>
						<el-select v-model="formData.oilCardNumber" filterable style="width: 100%">
							<el-option v-for="item in cardList" :key="item.id" :label="item.cardNumber" :value="item.cardNumber">
							</el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="总行驶里程(Km)">
						<el-input placeholder="" v-model="formData.totalMileage"></el-input>
					</jk-form-item>
					<jk-form-item label="车辆状态">
						<el-select v-model="formData.status" placeholder="" filterable>
							<el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value">
							</el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="参考保养里程(Km)">
						<el-input placeholder="" v-model="formData.referenceMileage"></el-input>
					</jk-form-item>
					<jk-form-item label="参考保养周期(月)">
						<el-input placeholder="" v-model="formData.referencePeriod"></el-input>
					</jk-form-item>
					<jk-form-item label="上次保养里程">
						<el-input placeholder="" v-model="formData.lastMileage"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="用车类型" required>
						<el-select v-model="formData.useType">
							<el-option value="公用"></el-option>
							<el-option value="私用"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="备注">
						<el-input placeholder="" v-model="formData.memo"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>随车资料</h4>
			<jk-form>
				<tr>
					<jk-form-item label="行驶证有效期">
						<el-date-picker
							style="width: 100%"
							v-model="formData.licenseValid"
							type="date"
							value-format="YYYY-MM-DD HH:mm:ss"
							placeholder="选择日期"
						>
						</el-date-picker>
					</jk-form-item>
					<jk-form-item label="扫描件" colWidth="500">
						<XnNewUpload v-model="formData.scanningCopy"></XnNewUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="交强险到期日">
						<el-date-picker
							style="width: 100%"
							v-model="formData.expireDate1"
							type="date"
							value-format="YYYY-MM-DD HH:mm:ss"
							placeholder="选择日期"
						>
						</el-date-picker>
					</jk-form-item>
					<jk-form-item label="电子保单">
						<XnNewUpload v-model="formData.attachment1"></XnNewUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="商业险到期日">
						<el-date-picker
							type="date"
							v-model="formData.expireDate2"
							placeholder="选择日期"
							size="large"
							class="time-picker"
							style="width: 100%"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="电子保单">
						<XnNewUpload v-model="formData.attachments2"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</el-drawer>
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import carKekeApi from '@/api/carKekeApi'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { CarStatusTag } from '@/utils/index'
	import { carType, carTypeFmts, carOptions, oilOptions, statusOptions, carStatusFmts } from '@/utils/carConstants'

	const form = reactive({
		keyWord: ''
	})
	const drawer = ref(false)
	const tableList = ref([])
	const actionType = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '车牌号',
			prop: 'licenseNo'
		},
		{
			label: '车辆品牌',
			prop: 'vehicleBrand'
		},
		{
			label: '车辆类型',
			prop: 'vehicleType',
			formatter: (row, column, cellValue, index) => {
				return carTypeFmts[cellValue]
			}
		},
		{
			label: '用车类型',
			prop: 'useType'
		}
	])
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	async function getTableList() {
		const ret = await carKekeApi.page({
			size: queryParms.size,
			current: queryParms.page,
			licenseNo: form.keyWord
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
			queryParms.total = ret.data.total
		}
	}
	const cardList = ref([])
	async function getCarList() {
		const ret = await carKekeApi.OilCardsList()
		if (ret.code !== 200) {
			return ElMessage.warning('请求失败')
		}
		cardList.value = ret.data
	}
	// -----------------------检索部分结束--------------------------
	// 抽屉部分
	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await carKekeApi.delete([
					{
						id
					}
				])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}

	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		query()
	}

	function add() {
		actionType.value = ''
		drawer.value = true
	}

	async function toExcel() {
		let expList
		const ret = await carKekeApi.page({
			...form
		})
		if (ret.code == 200) {
			expList = ret.data.records
		}
		const tHeader = []
		const filterVal = []
		Columuns.value.map((v) => {
			tHeader.push(v.label)
			filterVal.push(v.prop)
		})
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}

	async function toEdit(row, type) {
		formData.value = {
			...row,
			vehicleType: row.vehicleType ? Number(row.vehicleType) : row.vehicleType,
			fuel: row.fuel ? Number(row.fuel) : row.fuel,
			status: row.status ? Number(row.status) : row.status
		}
		actionType.value = type
		drawer.value = true
	}

	function query() {
		queryParms.page = 1
		getTableList()
	}

	const rules = [
		{ prop: 'licenseNo', label: '车牌号码' },
		{ prop: 'maintenanceDate', label: '上次保养日期' },
		{ prop: 'seats', label: '乘坐人数' },
		{ prop: 'yearAuditDate', label: '年审到期日' },
		{ prop: 'purchaseTime', label: '购置日期' },
		{ prop: 'purchasePrice', label: '购置价格' },
		{ prop: 'totalOilFuel', label: '总加油量' },
		{ prop: 'oilCardNumber', label: '油卡号码' },
		{ prop: 'useType', label: '用车类型' }
	]
	const save = async () => {
		let formDataFmt = { ...formData.value }
		tool.checkRequired(rules, formDataFmt)
		const ret = actionType.value == 'edit' ? await carKekeApi.edit(formDataFmt) : await carKekeApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			getTableList()
			drawer.value = false
			actionType.value = 'see'
		}
	}
	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}

	function resetInfo() {
		formData.value = {}
	}

	onMounted(async () => {
		getCarList()
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
