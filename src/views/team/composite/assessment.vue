<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="form.assType">
			<el-tab-pane label="班子考核列表" name="班子考核列表"></el-tab-pane>
			<el-tab-pane label="班子考核记录" name="班子考核记录"></el-tab-pane>
		</el-tabs>
		<template v-if="form.assType == '班子考核列表'">
			<el-form :model="form" inline>
				<el-form-item>
					<el-date-picker v-model="form.assYear" type="year" value-format="YYYY" placeholder="年份" />
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="query">查询</el-button>
					<el-button @click="reset">重置</el-button>
					<el-button type="primary" @click="add">新增</el-button>
				</el-form-item>
			</el-form>
			<JkNewTable ref="tableRef" :columns="Columuns" :queryApi="assessmentApi.page" :queryParms="form"> </JkNewTable>
		</template>
		<template v-else>
			<JkNewTable ref="tableRef" :columns="Columuns2" :queryApi="assessmentRecordApi.page" :queryParms="form">
			</JkNewTable>
		</template>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="600" @closed="resetInfo">
			<JkFormArea
				:title="`添加考核部门`"
				type="work"
				size="small"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<jk-form>
					<tr>
						<jk-form-item label="考核人" required>
							<el-select
								v-model="formData.assessorName"
								clearable
								filterable
								value-key="id"
								@change="
									(val) => {
										formData.assessorName = val.name
										formData.assessorId = val.id
									}
								"
							>
								<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="年度" required>
							<el-input disabled v-model="formData.assYear"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
		<el-drawer v-model="drawerAdd" :with-header="false" :destroy-on-close="true" :size="600" @closed="resetInfo">
			<JkFormArea
				:title="`添加考核部门`"
				type="work"
				size="small"
				:disabled="actionType == 'see'"
				@save="saveAdd"
				v-model="actionType"
			>
				<jk-form>
					<tr>
						<jk-form-item label="考核人" required>
							<el-select
								v-model="formData.assessorName"
								clearable
								filterable
								value-key="id"
								@change="
									(val) => {
										formData.assessorName = val.name
										formData.assessorId = val.id
									}
								"
							>
								<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="年度" required>
							<el-input disabled v-model="formData.assYear"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import assessmentRecordApi from '@/api/team/composite/assessmentRecordApi'
	import assessmentApi from '@/api/team/composite/assessmentApi'
	import { processStatusColor, processStatusFmt } from '@/utils/constants'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'

	const allUserList = tool.data.get('allUserList')
	const form = reactive({
		assType: '班子考核列表',
		assYear: moment().format('YYYY')
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '考核人',
			prop: 'assessorName'
		},
		{
			label: '考核年度',
			prop: 'assYear'
		},
		{
			label: '加分小计',
			prop: 'addScore'
		},
		{
			label: '减分小计',
			prop: 'minusScore'
		},
		{
			label: '考核总分',
			prop: 'totalScore'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 280,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toAdd(scope.row, 'add')}>
							加分
						</ElButton>
						<ElButton size="small" type="primary" onClick={() => toAdd(scope.row, 'reduce')}>
							減分
						</ElButton>
					</div>
				)
			}
		}
	])
	const Columuns2 = ref([
		{
			label: '考核人',
			prop: 'assessorName'
		},
		{
			label: '年度',
			prop: 'assYear'
		},
		{
			label: '考核类型',
			prop: 'dictType'
		},
		{
			label: '加分|减分类型',
			prop: 'dictName'
		},
		{
			label: '实际加|减分值',
			prop: 'realScore'
		},
		{
			label: '描述',
			prop: 'memo'
		}
	])
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			if (!['assOrg', 'assType'].includes(key)) form[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	const { del } = useDelete(assessmentApi.delete, query)

	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		formData.value.assYear = form.assYear
		drawer.value = true
	}
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret =
			actionType.value == 'edit' ? await assessmentApi.edit(formDataFmt) : await assessmentApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	// -----------------------抽屉部分結束--------------------------
	// -----------------------抽屉部分2--------------------------
	const drawerAdd = ref(false)
	function toAdd(row, type) {
		// actionType.value = type
		// formData.value.assYear = form.assYear
		// drawerAdd.value = true
	}
	function saveAdd() {}
</script>

<style scoped lang="scss"></style>
