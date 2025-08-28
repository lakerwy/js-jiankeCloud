<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-date-picker
					class="time-picker"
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

			<div style="float: right" flex="main:justify">
				<el-button type="danger" @click="toBatchDel">批量删除</el-button>
				<ImportExcelAttend :mapInfo="attendanceObj" @toNext="toNext" @toSucess="query" ref="importRef"
					>开始导入</ImportExcelAttend
				>
			</div>
		</el-form>

		<JKTable ref="tableRef" isSelect :columns="attendanceColumns" :loadData="loadData" size="small">
			<el-table-column label="操作" width="150" fixed="right">
				<template #default="scope">
					<el-form size="small">
						<el-button type="primary" @click="toEdit(scope.row, 'edit')">编辑</el-button>
						<el-button type="danger" @click="del(scope.row.id)">删除</el-button>
					</el-form>
				</template>
			</el-table-column>
		</JKTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				:title="`${actionType == 'add' ? '新增' : '编辑'}月度考勤`"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="所属年月" colspan="7">
							<el-date-picker
								class="time-picker"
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
						<jk-form-item label="姓名">
							<el-autocomplete
								style="width: 100%"
								value-key="id"
								placeholder=""
								:fetch-suggestions="fetchSuggestions"
								clearable
								v-model="formData.userName"
								@select="setPersonItems"
							>
								<template #default="{ item }">
									<div>{{ item.userName }}</div>
								</template>
							</el-autocomplete>
						</jk-form-item>
						<jk-form-item label="职位">
							<el-input placeholder="" v-model="formData.position"></el-input>
						</jk-form-item>
					</tr>
					<template>
						<tr>
							<jk-form-item label="人员类型">
								<el-select v-model="formData.userType" placeholder="">
									<el-option value="总部"></el-option>
									<el-option value="分公司"></el-option>
									<el-option value="外部"></el-option>
								</el-select>
							</jk-form-item>
							<jk-form-item label="所属公司">
								<el-input placeholder="" v-model="formData.company"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="身份证号">
								<el-input placeholder="" v-model="formData.idCardNumber"></el-input>
							</jk-form-item>
						</tr>
					</template>
					<tr>
						<jk-form-item label="一级部门">
							<el-input placeholder="" v-model="formData.firstOrgName"></el-input>
						</jk-form-item>
						<jk-form-item label="二级部门">
							<el-input placeholder="" v-model="formData.orgName"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="入职日期">
							<el-input placeholder="" v-model="formData.hireDate"></el-input>
						</jk-form-item>
						<jk-form-item label="离职日期">
							<el-input placeholder="" v-model="formData.leaveDate"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>考勤信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="应勤天数">
							<el-input placeholder="" v-model="formData.requiredDay"></el-input>
						</jk-form-item>
						<jk-form-item label="实勤天数">
							<el-input placeholder="" v-model="formData.realDay"></el-input>
						</jk-form-item>
						<jk-form-item label="未打卡-上班">
							<el-input placeholder="" v-model="formData.upMissNum"></el-input>
						</jk-form-item>
						<jk-form-item label="未打卡-下班">
							<el-input placeholder="" v-model="formData.downMissNum"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="实扣未打卡-上班">
							<el-input placeholder="" v-model="formData.realUpMissNum"></el-input>
						</jk-form-item>
						<jk-form-item label="实扣未打卡-下班">
							<el-input placeholder="" v-model="formData.realDownMissNum"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="全勤奖">
							<el-select v-model="formData.isFull" placeholder="" clearable>
								<el-option value="是"></el-option>
								<el-option value="否"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="迟到次数-A类">
							<el-input placeholder="" v-model="formData.lateNumA"></el-input>
						</jk-form-item>
						<jk-form-item label="迟到次数-B类">
							<el-input placeholder="" v-model="formData.lateNumB"></el-input>
						</jk-form-item>
						<jk-form-item label="迟到次数-C类">
							<el-input placeholder="" v-model="formData.lateNumC"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="病假天数">
							<el-input placeholder="" v-model="formData.sickDay"></el-input>
						</jk-form-item>
						<jk-form-item label="事假天数">
							<el-input placeholder="" v-model="formData.workDay"></el-input>
						</jk-form-item>
						<jk-form-item label="旷工天数">
							<el-input placeholder="" v-model="formData.minerDay"></el-input>
						</jk-form-item>
						<jk-form-item label="年假天数">
							<el-input placeholder="" v-model="formData.yearDay"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="实扣全月病假">
							<el-input placeholder="" v-model="formData.realMonthSickDay"></el-input>
						</jk-form-item>
						<jk-form-item label="实扣非全月病假">
							<el-input placeholder="" v-model="formData.realUnMonthSickDay"></el-input>
						</jk-form-item>
						<jk-form-item label="产假">
							<el-input placeholder="" v-model="formData.realMaterDay"></el-input>
						</jk-form-item>

						<jk-form-item label="加班时长(h)">
							<el-input v-model="formData.overtimeHour"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="产假天数">
							<el-input placeholder="" v-model="formData.materDay"></el-input>
						</jk-form-item>
						<jk-form-item label="婚假天数">
							<el-input placeholder="" v-model="formData.marryDay"></el-input>
						</jk-form-item>
						<jk-form-item label="丧假天数">
							<el-input placeholder="" v-model="formData.funDay"></el-input>
						</jk-form-item>
						<jk-form-item label="调休(h)">
							<el-input placeholder="" v-model="formData.adjustHour"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="备注" colspan="7">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup>
	import { Swall } from '@/utils/common'
	import { attendanceColumns, attendanceObj } from './utils/constant'
	import attendIndependenceApi from '@/api/hr/salary/attendIndependenceApi'
	import ImportExcelAttend from './components/ImportExcelAttend.vue'
	import tool from '@/utils/tool'
	import standardApi from '@/api/hr/salary/standardApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { ElMessage, ElMessageBox } from 'element-plus'
	const form = reactive({
		searchKey: '',
		yearMonth: ''
	})
	const { del } = useDelete(attendIndependenceApi.delete, query)
	const tableRef = ref(null)
	const actionType = ref('')
	const drawer = ref(false)
	const importRef = ref(null)
	const attendanceColumnsFmt = ref({})
	const formData = ref({})
	const userList = ref(tool.data.get('allUserList'))
	async function toNext(v) {
		let params = {
			importData: v
		}
		let ret
		ret = await attendIndependenceApi.importCheck(params)
		if (ret.code == 200) {
			importRef.value.textFmt = `一共导入${ret.data.total}条，其中成功${ret.data.sucCount}条，失败${ret.data.errCount}条,错误信息如下`
			importRef.value.resultList = ret.data.resultList.filter((v) => v.errorMsg != '')
			importRef.value.checkedList = ret.data.resultList.filter((v) => v.errorMsg == '')
			importRef.value.current++
		}
	}
	function loadData(parameter) {
		return attendIndependenceApi
			.page(
				Object.assign(parameter, {
					...form
				})
			)
			.then((ret) => {
				let res = ret.data
				return res
			})
	}
	function query() {
		tableRef.value.refresh(true)
	}
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	function toBatchDel() {
		let array = []
		let ret
		if (tableRef.value) {
			array = tableRef.value.element.getSelectionRows()
		}
		let ids = array.map((v) => ({
			id: v.id
		}))
		if (ids && ids.length > 0) {
			ElMessageBox.confirm(`确定批量删除这${ids.length}条数据吗?`, '提示', {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			}).then(async () => {
				ret = await attendIndependenceApi.delete(ids)

				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
		} else {
			ElMessage.warning('请选择要删除的数据')
		}
	}
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}

		const ret =
			actionType.value == 'edit'
				? await attendIndependenceApi.edit(formDataFmt)
				: await attendIndependenceApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	async function toEdit(row, type) {
		await getDetail(row.id)
		actionType.value = type
		drawer.value = true
	}
	async function getDetail(id) {
		const ret = await attendIndependenceApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}
	const rightPersonList = ref([])
	async function getMonthlyPerson() {
		const ret = await standardApi.personnelList({
			userType: '总部'
		})
		if (ret.code == 200) {
			rightPersonList.value = ret.data
		}
	}
	function fetchSuggestions(queryString, callback) {
		let filteredList =
			rightPersonList.value.length > 0
				? rightPersonList.value.filter((item) => {
						return item['userName'].toLowerCase().indexOf(queryString.toLowerCase()) > -1
				  })
				: []
		callback(filteredList)
	}
	function setPersonItems(item) {
		nextTick(() => {
			formData.value.userName = item.userName
			formData.value.orgName = item.orgName
			formData.value.orgId = item.orgId
			// formData.value.idCardNumber = item.idCardNumber
			formData.value.hireDate = item.hireDate
			formData.value.positiveTime = item.positiveTime
			formData.value.leaveDate = item.leaveDate
			formData.value.firstOrgId = item.firstOrgId
			formData.value.firstOrgName = item.firstOrgName
			formData.value.position = item.position
			formData.value.unitName = item.company
			formData.value.standardId = item.id
			formData.value.userId = item.userId
		})
	}
	function resetInfo() {
		formData.value = {}
	}
	function reset() {
		form.searchKey = ''
		form.yearMonth = ''
		query()
	}
	onMounted(() => {
		getMonthlyPerson()
		attendanceColumnsFmt.value = attendanceColumns.map((v) => {
			v.label = v.title
			v.prop = v.dataIndex
			return v
		})
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
