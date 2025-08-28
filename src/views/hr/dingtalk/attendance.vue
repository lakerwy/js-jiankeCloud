<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item>
				<el-date-picker
					class="time-picker"
					type="month"
					placeholder="请选择日期"
					v-model="form.yearMonth"
					value-format="YYYYMM"
					:clearable="false"
				></el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-input placeholder="关键词" v-model="form.searchKey" clearable></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="toEdit({}, 'add')">新增</el-button>
				<el-button type="danger" @click="del(ids)">删除</el-button>
				<el-button
					type="primary"
					@click="() => tableRef.toExcel(`月度汇总 统计日期：${moment(form.yearMonth).format('YYYY年MM月')}`)"
					>导出Excel</el-button
				>
				<el-button type="primary" @click="setPayDay">设置应计薪天数</el-button>
				<el-button type="primary" @click="addContent">设置员工白名单</el-button>
			</el-form-item>

			<div style="float: right" flex="">
				<div>
					当前状态：
					<el-tag size="large" class="mr-4" :type="nowStatus ? 'warning' : 'success'">{{
						nowStatus ? '同步中' : '空闲中'
					}}</el-tag>
				</div>

				<el-button type="success" :disabled="nowStatus" @click="doSync()">数据同步</el-button>
			</div>
		</el-form>
		<!-- :headerWidthObj="{ 16: 30, 17: 30, 20: 30, 21: 30 }" -->
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="empApi.page"
			:queryParms="form"
			v-model:selectedIds="ids"
			hasPage
		></JkNewTable>

		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100">
			<JkFormArea :title="`考勤记录`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<jk-form>
					<tr>
						<jk-form-item label="所属年月">
							<el-input v-model="formData.yearMonth" disabled placeholder="自动带出"></el-input>
						</jk-form-item>
						<jk-form-item label="部门">
							<el-input v-model="formData.orgName" disabled placeholder="自动带出"></el-input>
						</jk-form-item>
						<jk-form-item label="姓名">
							<el-select
								v-model="formData.userName"
								placeholder="请选择"
								clearable
								filterable
								value-key="id"
								@change="selectUser"
								style="width: 100%"
							>
								<el-option
									v-for="item in allUserList"
									:key="item.id"
									:label="`${item.name} - ${item.firstOrgName}`"
									:value="item"
								>
								</el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="全勤奖">
							<el-select v-model="formData.isFull" placeholder="请选择">
								<el-option label="是" value="是"></el-option>
								<el-option label="否" value="否"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="迟到A类">
							<el-input v-model="formData.lateNumA"></el-input>
						</jk-form-item>
						<jk-form-item label="迟到B类">
							<el-input v-model="formData.lateNumB"></el-input>
						</jk-form-item>
						<jk-form-item label="迟到C类">
							<el-input v-model="formData.lateNumC"></el-input>
						</jk-form-item>
						<jk-form-item label="应计薪天数">
							<el-input v-model="formData.requiredDay"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="实薪天数" colspan="1">
							<el-input v-model="formData.realDay"></el-input>
						</jk-form-item>
					</tr>

					<h4 style="margin-top: 22px">未打卡次数</h4>
					<tr>
						<jk-form-item label="上班">
							<el-input v-model="formData.upMissNum"></el-input>
						</jk-form-item>
						<jk-form-item label="下班">
							<el-input v-model="formData.downMissNum"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>实扣未打卡(次)</h4>
				<jk-form>
					<tr>
						<jk-form-item label="上班">
							<el-input v-model="formData.realUpMissNum"></el-input>
						</jk-form-item>
						<jk-form-item label="下班">
							<el-input v-model="formData.realDownMissNum"></el-input>
						</jk-form-item>
					</tr>

					<h4 style="margin-top: 22px">请假</h4>
					<tr>
						<jk-form-item label="旷工">
							<el-input v-model="formData.minerDay"></el-input>
						</jk-form-item>
						<jk-form-item label="事假">
							<el-input v-model="formData.workDay"></el-input>
						</jk-form-item>
						<jk-form-item label="病假">
							<el-input v-model="formData.sickDay"></el-input>
						</jk-form-item>
						<jk-form-item label="婚嫁">
							<el-input v-model="formData.marryDay"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="产假">
							<el-input v-model="formData.materDay"></el-input>
						</jk-form-item>
						<jk-form-item label="丧假">
							<el-input v-model="formData.funDay"></el-input>
						</jk-form-item>
						<jk-form-item label="年假">
							<el-input v-model="formData.yearDay"></el-input>
						</jk-form-item>
						<jk-form-item label="调休(h)">
							<el-input v-model="formData.adjustHour"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="加班（h）" colspan="1">
							<el-input v-model="formData.overtimeHour"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
		<el-drawer v-model="drawerContent" :with-header="false" :destroy-on-close="true" :size="1100">
			<div style="padding: 10px 0 0 30px">
				<div style="width: 999px">
					<div flex="main:justify">
						<h2 class="font-[600] text-[24px]">设置员工白名单</h2>
					</div>
					<div class="pra-line"></div>
					<el-form :model="whiteForm" inline>
						<el-form-item label="关键词">
							<el-input placeholder="请输入关键词" v-model="whiteForm.searchKey" clearable></el-input>
						</el-form-item>
						<el-form-item label="类型">
							<el-select style="width: 100%" v-model="whiteForm.type" placeholder="请选择">
								<el-option value="高管"></el-option>
								<el-option value="返聘"></el-option>
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-button type="primary" @click="whiteQuery">查询</el-button>
							<el-button @click="whiteReset">重置</el-button>
							<el-button type="primary" @click="handleAdd">新增</el-button>
						</el-form-item>
					</el-form>
					<JkNewTable
						ref="whiteRef"
						class="tableArea mb-4"
						:queryApi="whiteListApi.page"
						:columns="contentColumn"
						:queryParms="whiteForm"
						hasPage
					></JkNewTable>
				</div>
			</div>
			<el-dialog
				:title="`${handelType == 'edit' ? '编辑' : '添加'}白名单人员`"
				width="600px"
				v-model="visible"
				@closed="() => ((lonelyObj = {}), (handelType = ''))"
			>
				<a-form
					ref="lonelyRef"
					:labelCol="{ style: { width: '80px' } }"
					:rules="rules"
					:model="lonelyObj"
					name="lonelyRef"
				>
					<a-form-item label="姓名" name="userName">
						<el-select
							v-model="lonelyObj.userName"
							placeholder="请选择"
							clearable
							filterable
							value-key="id"
							@change="setUser"
							style="width: 100%"
						>
							<el-option
								v-for="item in allUserList"
								:key="item.id"
								:label="`${item.name} - ${item.firstOrgName}`"
								:value="item"
							>
							</el-option>
						</el-select>
					</a-form-item>
					<a-form-item label="类型" name="type">
						<el-select style="width: 100%" v-model="lonelyObj.type" placeholder="请选择">
							<el-option value="高管"></el-option>
							<el-option value="返聘"></el-option>
						</el-select>
					</a-form-item>
				</a-form>
				<template #footer>
					<div class="dialog-footer">
						<el-button size="default" @click="visible = false">取 消</el-button>
						<el-button size="default" type="primary" @click="saveLonelyObj()">确 定</el-button>
					</div>
				</template>
			</el-dialog>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import { ElMessage, ElMessageBox } from 'element-plus'
	import empApi from '@/api/hr/dingtalk/empApi'
	import { syncAttendAsync, syncAttendStatus } from '@/api/webapp'
	import { useAttendanceColumn } from './constant'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import whiteListApi from '@/api/hr/dingtalk/whiteListApi'

	const { Columuns } = useAttendanceColumn({
		toEdit,
		del
	})

	// 所有用户
	const allUserList = tool.data.get('allUserList')
	const nowStatus = ref(false)
	async function doSync() {
		if (!form.yearMonth) {
			Swall('error', '请先选择月份')
			return
		}
		ElMessageBox.confirm(`是否同步钉钉${moment(form.yearMonth).format('YYYY年MM月')}考勤数据`, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				await syncAttendAsync({ ym: form.yearMonth })
				nowStatus.value = true
			})
			.catch((error) => {})
	}

	async function getSyncStatus() {
		const ret = await syncAttendStatus()
		if (ret.code == 200) nowStatus.value = ret.data
	}
	// -----------------------检索部分--------------------------

	const form = reactive({
		searchKey: '',
		yearMonth: moment().subtract(1, 'month').format('YYYYMM')
	})

	const ids = ref([])
	const tableRef = ref()

	function query() {
		getSyncStatus()
		tableRef.value.getList()
	}
	function reset() {
		form.searchKey = ''
		form.yearMonth = moment().subtract(1, 'month').format('YYYYMM')

		tableRef.value.getList(true)
	}

	// -----------------------检索部分结束--------------------------

	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function selectUser(item) {
		formData.value.userId = item.id
		formData.value.userName = item.name
		formData.value.orgName = item.firstOrgName
	}
	function toEdit(row, type) {
		formData.value = {
			...row
		}
		if (type == 'add') {
			formData.value.yearMonth = form.yearMonth
			formData.value.lateNumA = 0
			formData.value.lateNumB = 0
			formData.value.lateNumC = 0
			formData.value.isFull = '否'

			formData.value.upMissNum = 0
			formData.value.downMissNum = 0
			formData.value.realUpMissNum = 0
			formData.value.realDownMissNum = 0

			formData.value.minerDay = 0
			formData.value.workDay = 0
			formData.value.sickDay = 0
			formData.value.marryDay = 0
			formData.value.materDay = 0
			formData.value.funDay = 0
			formData.value.adjustHour = 0
			formData.value.yearDay = 0
			formData.value.overtimeHour = 0

			formData.value.category = '新增'
		} else {
			formData.value.category = '修改'
		}
		actionType.value = type
		drawer.value = true
	}

	async function save() {
		const ret = formData.value.id ? await empApi.edit(formData.value) : await empApi.add(formData.value)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
		} else {
			Swall('error', ret.msg)
		}
	}

	function del(params) {
		console.log('params', params)
		if (!params?.length) {
			Swall('error', '请先选择要删除的行')
			return
		}
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await empApi.delete(params)
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch(() => {})
	}
	// 设置应计薪天数
	async function setPayDay() {
		ElMessageBox.prompt('请设置应计薪天数', {
			confirmButtonText: '确认',
			cancelButtonText: '取消',
			inputPattern: /^\d+(\.\d+)?$/,
			inputErrorMessage: '请输入应计薪天数'
		}).then(async ({ value }) => {
			const ret = await empApi.setRequiredDay({
				requiredDay: value,
				yearMonth: form.yearMonth
			})
			if (ret.code == 200) {
				Swall('success', '操作成功')
				query()
			}
		})
	}
	// -----------------------白名单抽屉部分--------------------------
	const whiteRef = ref()
	const whiteForm = ref({
		searchKey: ''
	})
	const contentColumn = ref([
		{
			label: '姓名',
			prop: 'userName'
		},
		{
			label: '类型',
			prop: 'type'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => handleEdit(scope.row)} class="op_button_css">
							编辑
						</ElButton>
						<ElButton size="small" type="danger" onClick={() => toDel(scope.row.id)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	function toDel(id) {
		ElMessageBox.confirm('确认是否删除该项内容？', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const res = await whiteListApi.delete([{ id: id }])
				if (res.code == 200) {
					Swall('success', '操作成功')
					whiteQuery()
				} else {
					// 操作失败的处理
					ElMessage.error(res.msg)
				}
			})
			.catch(() => {
				ElMessage.warning('已取消操作')
			})
	}
	function whiteQuery() {
		whiteRef.value.getList()
	}
	function whiteReset() {
		whiteForm.value = {}
		nextTick(() => {
			whiteQuery()
		})
	}
	function handleAdd() {
		handelType.value = 'add'
		visible.value = true
	}
	function handleEdit(row) {
		handelType.value = 'edit'
		lonelyObj.value = { ...row }
		visible.value = true
	}
	const drawerContent = ref(false)
	function addContent() {
		drawerContent.value = true
	}
	const lonelyObj = ref({})
	const visible = ref(false)
	const handelType = ref('')
	const rules = reactive({
		userName: [{ required: true, trigger: 'change' }],
		type: [{ required: true, trigger: 'change' }]
	})
	const lonelyRef = ref()
	async function saveLonelyObj() {
		lonelyRef.value.validate().then(async () => {
			let res =
				handelType.value == 'add' ? await whiteListApi.add(lonelyObj.value) : await whiteListApi.edit(lonelyObj.value)
			if (res.code == 200) {
				lonelyObj.value = {}
				visible.value = false
				whiteQuery()
			} else {
				Swall('error', res.msg)
			}
		})
	}
	function setUser(item) {
		lonelyObj.value.userId = item.id
		lonelyObj.value.userName = item.name
	}
	onBeforeMount(() => {
		nextTick(async () => {
			getSyncStatus()
			query()
		})
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
