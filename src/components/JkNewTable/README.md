JkNewTable 重封装组件说明
====

封装说明
----
例子1
----
（基础使用) -- 封装了表格的查询、重置、分页、导出、删除功能
--除去 `el-table` 自带属性外
Columuns: 表格列配置
queryApi: 查询接口
queryParms: 查询参数
hasPage: 是否分页
pageSize: 分页大小设置，默认10
hasToExcel: 是否导出
isLoading: 是否加载中
headerWidthObj: 设置表头第几行的宽度设置，key为第几行，value为宽度

modelValue: 表格数据,通过v-model双向绑定数据
isAddColumn: 是否添加列，默认添加删除列
addConfig: 添加列配置--idFlag: 是否添加id字段，默认添加, isSaveOne: 是否保存单条数据，默认不保存, disable: 是否禁用，默认不禁用, tableObj: 添加数据时给表格添加的数据
```vue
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
			:headerWidthObj="{ 9: 30 }"
		></JkNewTable>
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
		notExport: true  // 是否导出该列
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
		prop: 'branchName',
		hidden: true, // hidden渲染时隐藏该列，可导出该列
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
		render: (h, scope) => {  // 重新渲染该列的内容 scope = { row, column, $index }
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
// -----------------------检索部分结束--------------------------
</script>
```

例子2
----
（简单的表格，主要是流程里面各种表格操作 -- 封装了表格的添加功能

```vue
<template>
	<JkNewTable
		class="tableArea mb-4"
		size="small"
		v-model="formData.bjson"
		:columns="partyColumnB"
		isAddColumn
		:addConfig="{ isSaveOne: true }"
		show-summary
		:summary-method="(v) => tool.getThousandSum(v, ['contractMoney'])"
		
	></JkNewTable>
</template>

<script setup>
const partyColumnB = ref([
	{
		label: '合同乙方名称',
		prop: 'contractName',
		labelClassName: 'labelRequired',
		render: (h, scope) => {
			return <ElInput v-model={scope.row.contractName} placeholder="" />
		}
	},
	{
		label: '负责业务内容',
		prop: 'businessContent',
		labelClassName: 'labelRequired',
		render: (h, scope) => {
			return <ElInput v-model={scope.row.businessContent} type="textarea" autosize={{ minRows: 2 }} />
		}
	},
	{
		// label: '所占合同金额（元）',
		prop: 'contractMoney',
		labelClassName: 'labelRequired',
		renderHeader: ({ column, $index }) => {
			return (
				<el-tooltip effect="light" content="合同中约定乙方的金额" placement="top">
					所占合同金额（元）
				</el-tooltip>
			)
		},
		render: (h, scope) => {
			return (
				<AInputNumber
					disabled={options.isDisabled}
					v-model:value={scope.row.contractMoney}
					formatter={formatNumber}
					parser={(value) => value.replace(/$s?|(,*)/g, '')}
					bordered={false}
					controls={false}
				/>
			)
		}
	},
	{
		label: '牵头管理费',
		prop: 'leadFee',
		labelClassName: 'labelRequired',
		render: (h, scope) => {
			return (
				<AInputNumber
					disabled={options.isDisabled}
					v-model:value={scope.row.leadFee}
					formatter={formatNumber}
					parser={(value) => value.replace(/$s?|(,*)/g, '')}
					bordered={false}
					controls={false}
				/>
			)
		}
	},
	{
		label: '备注',
		prop: 'memo',
		renderHeader: ({ column, $index }) => {
			return (
				<el-tooltip effect="light" content="是否从建科走账" placement="top">
					备注
				</el-tooltip>
			)
		},
		render: (h, scope) => {
			return <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		}
	}
])
const formData = ref({
	bjson: []
})
</script>
```



