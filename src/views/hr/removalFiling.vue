<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item>
				<el-input placeholder="关键词搜索" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="">
				<TimeRangePicker v-model="form.startPrintDate" v-model:To="form.endPrintDate" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="removalFilingApi.page"
			:queryParms="form"
			hasPage
			pagePosition="right"
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="任免归档" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<jk-form>
					<tr>
						<jk-form-item label="编号" required>
							<el-input placeholder="" v-model="formData.snNo"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="标题" required>
							<el-input placeholder="" v-model="formData.title"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="印发日期" required>
							<el-date-picker
								type="date"
								v-model="formData.printDate"
								placeholder="选择日期"
								size="large"
								class="time-picker"
								style="width: 100%"
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="描述">
							<el-input placeholder="" v-model="formData.memoDesc"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="联系人" required>
							<el-input placeholder="" v-model="formData.contactName"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="联系电话" required>
							<el-input placeholder="" v-model="formData.phone"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="附件" required>
							<XnNewUpload v-model="formData.attach"></XnNewUpload>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import removalFilingApi from '@/api/hr/removalFilingApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '编号',
			prop: 'snNo'
		},
		{
			label: '标题',
			prop: 'title'
		},
		{
			label: '印发日期',
			prop: 'printDate'
		},
		{
			label: '描述',
			prop: 'memoDesc'
		},
		{
			label: '联系人',
			prop: 'contactName'
		},
		{
			label: '联系电话',
			prop: 'phone'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
							编辑
						</ElButton>
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	const { del } = useDelete(removalFilingApi.delete, query)
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		drawer.value = true
		formData.value.snNo = `鄂建科人发（${moment().format('YYYY')}）第 x 号`
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	const rules = [
		{ label: '编号', prop: 'snNo' },
		{ label: '标题', prop: 'title' },
		{ label: '印发日期', prop: 'title' },
		{ label: '联系人', prop: 'contactName' },
		{ label: '联系电话', prop: 'phone' },
		{ label: '附件', prop: 'attach' }
	]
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
			actionType.value == 'edit' ? await removalFilingApi.edit(formDataFmt) : await removalFilingApi.add(formDataFmt)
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
	// -----------------------抽屉部分结束--------------------------
</script>

<style lang="scss" scoped></style>
