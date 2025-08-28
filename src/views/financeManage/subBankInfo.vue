<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="账户余额最后更新时间">
				<el-date-picker
					format="YYYY-MM-DD"
					value-format="YYYY-MM-DD"
					v-model="form.balanceUpdateTime"
					type="date"
					placeholder="请选择日期"
				/>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button type="danger" @click="handleDel">批量删除</el-button>
				<upload-excel :on-success="handleSuccess" />
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="subBankApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
			@selection-change="handleSelectionChange"
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				:title="`${actionType == 'add' ? '新增' : '编辑'}分公司银行账户信息`"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<jk-form>
					<tr>
						<jk-form-item label="分公司名称" required>
							<el-input placeholder="" v-model="formData.branchName"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="开户行名称" required>
							<el-input placeholder="" v-model="formData.bankName"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="银行账户" required>
							<el-input placeholder="" v-model="formData.bankAccount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="账户余额" required>
							<a-input-number
								:disabled="actionType == 'see'"
								v-model:value="formData.accountBalance"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/$s?|(,*)/g, '')"
								:bordered="false"
								:controls="false"
								style="min-width: 140px"
							/>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import subBankApi from '@/api/biz/subBankApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { formatNumber } from '@/views/flw/customform/paymentOrder/fundCom'
	import moment from 'moment'
	import expenseApi from '@/api/prjPayment/expenseApi'
	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			type: 'selection',
			width: 50,
			notExport: true
		},
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '分公司名称',
			prop: 'branchName'
		},
		{
			label: '开户行名称',
			prop: 'bankName'
		},
		{
			label: '银行账户',
			prop: 'bankAccount'
		},
		{
			label: '账户余额（元）',
			prop: 'accountBalance'
		},
		{
			label: '账户余额最后更新时间',
			prop: 'balanceUpdateTime',
			notExport: true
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
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.getList(true)
	}
	const { del } = useDelete(subBankApi.delete, query)
	const selection = ref([])
	function handleSelectionChange(val) {
		selection.value = val
	}
	function handleDel() {
		if (selection.value.length == 0) {
			return Swall('warning', '请选择要删除的数据')
		}
		let ids = selection.value.map((v) => ({ id: v.id }))
		del(ids)
	}
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	const rules = [
		{ label: '分公司名称', prop: 'branchName' },
		{ label: '开户行名称', prop: 'bankName' },
		{ label: '银行账户', prop: 'bankAccount' },
		{ label: '账户余额', prop: 'accountBalance' }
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
		const ret = actionType.value == 'edit' ? await subBankApi.edit(formDataFmt) : await subBankApi.add(formDataFmt)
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
	// excel导入
	const mapObj = {
		公司名称: 'branchName',
		开户行名称: 'bankName',
		账号: 'bankAccount',
		余额: 'accountBalance'
	}
	const importList = ref([])
	function handleSuccess({ header, results }) {
		nextTick(() => {
			importList.value = []
			const res = results.map((obj) => {
				const newObj = {}
				const zhKeys = Object.keys(obj)
				zhKeys.forEach((zhkey) => {
					const enKey = mapObj[zhkey]
					// if(当前的key是日期相关的，要额外处理)
					newObj[enKey] = obj[zhkey]
				})
				return newObj
			})
			importList.value = [...res].map((v) => {
				Object.keys(v).forEach((k) => {
					if (k == 'undefined') {
						delete v[k]
					}
				})
				return v
			})
			importNotice()
		})
	}
	async function importNotice() {
		const ret = await subBankApi.importData({
			importData: importList.value.map((item) => {
				const updatedItem = { ...item }
				for (const key in updatedItem) {
					if (typeof updatedItem[key] === 'number' && !isNaN(updatedItem[key])) {
						updatedItem[key] = parseFloat(updatedItem[key].toFixed(2))
					}
				}
				return updatedItem
			})
		})
		if (ret.code == 200) {
			Swall('success', '导入成功')
			query()
		}
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
