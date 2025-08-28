<template>
	   <!--月度工资标准 -->
	<div>
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.isSpec" placeholder="是否标记" clearable style="width: 150px">
					<el-option value="是"></el-option>
					<el-option value="否"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.userType" placeholder="员工类别" clearable style="width: 150px">
					<el-option value="总部"></el-option>
					<el-option value="分公司"></el-option>
					<el-option value="其他人员"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-date-picker
					type="month"
					placeholder="请选择日期"
					v-model="form.yearMonth"
					value-format="YYYYMM"
				></el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
			<div style="float: right">
				<el-popover :visible="visible" placement="top" :width="260" @hide="resetCopy()">
					<el-form>
						<el-form-item label="源月份">
							<el-date-picker
								type="month"
								v-model="form.fromYearMonth"
								placeholder="选择日期"
								style="width: 100%"
								value-format="YYYYMM"
							></el-date-picker>
						</el-form-item>
						<el-form-item label="复制到">
							<el-date-picker
								type="month"
								v-model="form.toYearMonth"
								placeholder="选择日期"
								style="width: 100%"
								value-format="YYYYMM"
							></el-date-picker>
						</el-form-item>
					</el-form>
					<div style="float: right; margin: 0" flex="">
						<el-button size="small" text @click="visible = false">取消</el-button>
						<el-button size="small" type="primary" @click="toCopy"> 确认 </el-button>
					</div>
					<template #reference>
						<el-button type="info" @click="visible = true">数据复制</el-button>
					</template>
				</el-popover>

				<el-button type="danger" @click="toBatchDel">批量删除</el-button>
				<ImportExcel :mapInfo="obj" @toNext="toNext" @toSucess="query" type="月工资标准" ref="importRef"
					>开始导入</ImportExcel
				>
			</div>
		</el-form>

		<JKTable
			@row-dblclick="(row) => toEdit(row, 'see')"
			:row-class-name="tableRowClassName"
			ref="tableRef"
			:columns="monthlyStandardColumns"
			:loadData="loadData"
			:isSelect="true"
			:isSerial="false"
			size="small"
		>
			<el-table-column label="操作" width="140" align="center" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</JKTable>
		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo">
			<JkFormArea
				title="月工资标准"
				type="work"
				:sn="formData.sn"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="所属年月" required>
							<el-date-picker
								type="month"
								placeholder="请选择日期"
								v-model="formData.yearMonth"
								style="width: 100%"
								value-format="YYYYMM"
							>
							</el-date-picker>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="用户类型" required>
							<el-radio-group v-model="formData.userType" size="small" @change="changePersonOption">
								<el-radio label="总部"> </el-radio>
								<el-radio label="分公司"> </el-radio>
								<el-radio label="其他人员"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="姓名" required>
							<el-input
								placeholder=""
								clearable
								v-model="formData.userName"
								v-if="formData.userType == '其他人员'"
							></el-input>
							<el-select
								v-model="formData.userName"
								placeholder=""
								filterable
								clearable
								@change="setPersonItems"
								value-key="id"
								v-else
							>
								<el-option
									v-for="item in rightPersonList"
									:key="item.value"
									:label="item.userName + '-' + item.orgName"
									:value="item"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="职位">
							<el-input placeholder="" v-model="formData.position"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="身份证号" required>
							<el-input placeholder="" v-model="formData.idCardNumber"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="一级部门">
							<el-select clearable filterable v-model="formData.firstOrgName" allow-create placeholder="请选择部门">
								<el-option
									v-for="item in alldeptDictionary"
									:key="item.id"
									:label="item.name"
									:value="item.name"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="二级部门">
							<el-select clearable filterable v-model="formData.orgName" allow-create placeholder="请选择部门">
								<el-option
									v-for="item in alldeptDictionary"
									:key="item.id"
									:label="item.name"
									:value="item.name"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="是否标记">
							<el-radio-group v-model="formData.isSpec" size="small">
								<el-radio label="是"> </el-radio>
								<el-radio label="否"> </el-radio>
							</el-radio-group>
						</jk-form-item>
						<jk-form-item label="是否实习生">
							<el-radio-group v-model="formData.isTry" size="small">
								<el-radio label="是"> </el-radio>
								<el-radio label="否"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="发放工龄工资">
							<el-radio-group v-model="formData.haveSeniorityPay" size="small">
								<el-radio label="是"> </el-radio>
								<el-radio label="否"> </el-radio>
							</el-radio-group>
						</jk-form-item>
						<jk-form-item label="发放生日福利">
							<el-radio-group v-model="formData.haveBirthdayPay" size="small">
								<el-radio label="是"> </el-radio>
								<el-radio label="否"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="入职日期">
							<el-date-picker
								type="date"
								placeholder="请选择日期"
								v-model="formData.hireDate"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="离职日期">
							<el-date-picker
								type="date"
								placeholder="请选择日期"
								v-model="formData.leaveDate"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="转正日期">
							<el-date-picker
								type="date"
								placeholder="请选择日期"
								v-model="formData.positiveTime"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="出生日期">
							<el-date-picker
								type="date"
								placeholder="请选择日期"
								v-model="formData.birthDay"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>其他信息 Other Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="工资发放公司" required>
							<el-input placeholder="" v-model="formData.company"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="基本工资" colspan="2">
							<el-input placeholder="" v-model="formData.basicAmount"></el-input>
						</jk-form-item>
						<jk-form-item label="月工资标准" colspan="4">
							<el-input placeholder="" v-model="formData.standardAmount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="岗位工资" colspan="2">
							<el-input placeholder="" v-model="formData.postAmount"></el-input>
						</jk-form-item>
						<jk-form-item label="绩效工资" colspan="4">
							<el-input placeholder="" v-model="formData.meritAmount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="绩效系数">
							<a-input-number
								style="width: 100%"
								clearable
								placeholder=""
								:controls="false"
								:bordered="false"
								:disabled="actionType == 'see'"
								v-model:value="formData.meritRate"
							/>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="当月变动">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.monthChange"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>成本归属 Cost Information</h4>
				<jk-form>
					<JkDynamicTable v-model="formData.costList">
						<el-table-column label="成本类型" prop="type" width="150">
							<template #default="scope">
								<el-select clearable filterable v-model="scope.row.type" placeholder="请选择类型">
									<el-option
										v-for="item in ['工资', '社保', '公积金', '注册补贴', '员工福利', '外业补贴']"
										:label="item"
										:value="item"
									></el-option>
								</el-select>
							</template>
						</el-table-column>
						<el-table-column label="部门名称" prop="dept">
							<template #default="scope">
								<el-select
									value-key="id"
									clearable
									filterable
									v-model="scope.row.dept"
									allow-create
									placeholder="请选择部门"
									@change="
										(val) => {
											scope.row.dept = val.name || val
											scope.row.deptId = val.id || null
										}
									"
								>
									<el-option
										v-for="item in alldeptDictionary"
										:key="item.id"
										:label="item.name"
										:value="item"
									></el-option>
								</el-select>
							</template>
						</el-table-column>

						<el-table-column label="成本占比" prop="rate" width="200">
							<template #default="scope">
								<a-input-number
									:formatter="(value) => calcFn.mul(Number(value), 100)"
									:parser="(value) => calcFn.divide(Number(value), 100)"
									:bordered="false"
									:min="0"
									:max="1"
									:precision="4"
									addon-after="%"
									:controls="false"
									size="large"
									v-model:value="scope.row.rate"
									:disabled="actionType == 'see'"
								/>
							</template>
						</el-table-column>
					</JkDynamicTable>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup>
	import moment from 'moment'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import standardApi from '@/api/hr/salary/standardApi'
	import importApi from '@/api/hr/salary/importApi'
	import { Swall } from '@/utils/common'
	import { monthlyStandardColumns, monthlyStandardObj } from './utils/constant'
	import tool from '@/utils/tool'
	import { calcFn } from '@/utils/math.js'
	const visible = ref(false)
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const form = reactive({
		searchKey: '',
		yearMonth: moment().format('YYYYMM'),
		isSpec: '',
		isTry: ''
	})
	const drawer = ref(false)
	const importRef = ref()
	const actionType = ref()
	const formData = ref({
		isSpec: '否',
		isTry: '否',
		haveSeniorityPay: '是',
		haveBirthdayPay: '是'
	})
	// -----------------------检索部分开始--------------------------
	const obj = monthlyStandardObj
	watch(
		() => formData.value.idCardNumber,
		(newVal, oldVal) => {
			formData.value.birthDay = ''
			nextTick(() => {
				const regex = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
				if (!regex.test(newVal)) {
					return // 不是合格的身份证号，不做操作
				}
				const { birthDate, age } = tool.checkIDNumber(newVal)
				formData.value.birthDay = birthDate
			})
		},
		{ immediate: true }
	)
	async function toNext(importList, fieldList) {
		const ret =
			fieldList && fieldList.length > 0
				? await standardApi.importUpdate({
						infoList: importList,
						fieldList
				  })
				: await importApi.standard({
						importList,
						type: '月工资标准'
				  })
		if (ret.code == 200) {
			importRef.value.batchId = ret.data.batchId
			importRef.value.batchType = ret.data.type
			importRef.value.textFmt = `一共导入${ret.data.total}条，其中成功${ret.data.sucCount}条，失败${ret.data.errCount}条,错误信息如下`
			importRef.value.resultList = ret.data.resultList
			importRef.value.current++
		}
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
				const ret = await standardApi.delete([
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
		queryFlag.value = false
		Object.keys(form).forEach((key) => {
			if (key == 'yearMonth') {
				form[key] = moment().format('YYYYMM')
			} else {
				form[key] = ''
			}
		})
		query()
	}

	function add() {
		actionType.value = ''
		drawer.value = true
	}
	function filterData(data) {
		// 过滤空数组
		let nonEmptyArrays = data.filter((subArray) => subArray.length > 0)
		// 存储不重复的数据项
		let uniqueData = []
		let uniqueIds = new Set()
		nonEmptyArrays.forEach((subArray) => {
			subArray.forEach((item) => {
				// 检查是否已经存在相同id的数据项
				if (!uniqueIds.has(item.id)) {
					uniqueIds.add(item.id)
					uniqueData.push(item)
				}
			})
		})
		return uniqueData
	}
	function toBatchDel() {
		let array = []
		array.push(tableRef.value.element.getSelectionRows())

		let ids = filterData(array).map((v) => ({
			id: v.id
		}))
		if (ids && ids.length > 0) {
			ElMessageBox.confirm(`确定批量删除这${ids.length}条数据吗?`, '提示', {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			}).then(async () => {
				const ret = await standardApi.delete(ids)
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
		} else {
			ElMessage.warning('请选择要删除的数据')
		}
	}

	async function toEdit(row, type) {
		await getDetail(row.id)
		actionType.value = type
		drawer.value = true
	}
	async function getDetail(id) {
		const ret = await standardApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
				formData.value.costList = JSON.parse(formData.value.costJson)
			})
		}
	}
	function resetCopy() {
		form.fromYearMonth = ''
		form.toYearMonth = ''
		visible.value = false
	}
	async function toCopy() {
		if (!form.fromYearMonth || !form.toYearMonth) {
			Swall('error', '请选择复制的起止年月')
			return
		}
		await ElMessageBox.confirm(`确定复制${form.fromYearMonth}的数据到${form.toYearMonth}吗?`, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await standardApi.copy({
					fromYearMonth: form.fromYearMonth,
					toYearMonth: form.toYearMonth
				})
				if (ret.code == 200) {
					Swall('success', '操作成功')
					resetCopy()
					query()
				} else {
					Swall('error', ret.msg)
				}
			})
			.catch((error) => {})
	}
	const queryFlag = ref(false)
	function query() {
		tableRef.value.refresh(true)
	}
	function checkRates(arr) {
		// 使用一个对象来存储每种 type 的累计 rate
		const rateSumByType = {}
		// 遍历数组，累加相同 type 的 rate
		arr.forEach((item) => {
			const { type, rate } = item
			if (rateSumByType[type]) {
				rateSumByType[type] += rate
			} else {
				rateSumByType[type] = rate
			}
		})
		// 检查每种 type 的累计 rate 是否等于 1
		for (let type in rateSumByType) {
			if (rateSumByType[type] !== 1) {
				return false
			}
		}
		return true
	}
	const save = async () => {
		let formDataFmt = { ...formData.value }
		if (formDataFmt.costList && formDataFmt.costList.length > 0) {
			if (!checkRates(formDataFmt.costList)) {
				Swall('error', '相同类型成本占比总和需要等于100%!')
				return
			}
		}
		formDataFmt.costJson =
			formDataFmt.costList && formDataFmt.costList.length > 0 ? JSON.stringify(formDataFmt.costList) : null
		if (!formDataFmt.userId && formDataFmt.userType == '总部') {
			Swall('error', '当前用户ID异常，请联系管理员！')
			return
		}
		tool.checkRequired(['yearMonth', 'userType', 'userName', 'idCardNumber', 'company'], formDataFmt)
		formDataFmt.type = '月工资标准'
		const ret = actionType.value == 'edit' ? await standardApi.edit(formDataFmt) : await standardApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		}
	}

	function resetInfo() {
		formData.value = {
			isSpec: '否',
			isTry: '否',
			haveSeniorityPay: '是',
			haveBirthdayPay: '是',
			costList: []
		}
	}

	const allPersonList = ref([])
	const rightPersonList = ref([])
	async function getAllPerson() {
		const ret = await standardApi.personnelList()
		if (ret.code == 200) {
			allPersonList.value = ret.data
		}
	}
	const tableRef = ref()
	function loadData(parameter) {
		return standardApi
			.page(
				Object.assign(parameter, {
					...form
				})
			)
			.then((ret) => {
				let res = ret.data
				res.records.forEach((item) => {})
				return res
			})
	}
	function changePersonOption() {
		nextTick(() => {
			formData.value.userName = ''
			rightPersonList.value = allPersonList.value.filter((item) => {
				return item.userType == formData.value.userType
			})
		})
	}

	function setPersonItems(item) {
		nextTick(() => {
			formData.value.userName = item.userName
			formData.value.orgName = item.orgName
			formData.value.orgId = item.orgId
			formData.value.position = item.position
			formData.value.positionId = item.positionId
			formData.value.idCardNumber = item.idCardNumber
			formData.value.hireDate = item.hireDate
			formData.value.positiveTime = item.positiveTime
			formData.value.leaveDate = item.leaveDate
			formData.value.firstOrgId = item.firstOrgId
			formData.value.firstOrgName = item.firstOrgName
			formData.value.userId = item.userId
		})
	}
	function tableRowClassName(Obj, rowIndex) {
		if (Obj.row.isSpec == '是') {
			return 'warning-row'
		}
		return ''
	}

	onMounted(async () => {
		await getAllPerson()
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.el-table .warning-row) {
		--el-table-tr-bg-color: var(--el-color-warning-light-9);
	}
</style>
