<template>
	<a-card :bordered="false">
		<a-row>
			<a-col :span="5">
				<el-tree-v2
					v-if="treeData.length > 0"
					:data="treeData"
					:props="treeFieldNames"
					:height="750"
					@node-click="treeSelect"
					style="max-width: 750px; margin-right: 10px"
				/>
				<a-empty v-else :image="Empty.PRESENTED_IMAGE_SIMPLE" />
			</a-col>
			<a-col :span="19">
				<el-form :model="form" inline>
					<el-form-item label="类目名称">
						<el-input placeholder="" v-model="form.searchKey"></el-input>
					</el-form-item>
					<el-form-item>
						<el-button type="primary" @click="query">查询</el-button>
						<el-button type="primary" @click="formRef.onOpen(undefined, 'BP', form.parentId)">新增</el-button>
						<el-button @click="reset">重置</el-button>
					</el-form-item>
				</el-form>
				<el-table
					:data="tableList"
					border
					table-layout="auto"
					:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
					@row-dblclick="(row) => formRef.onOpen(row, 'BP')"
				>
					<el-table-column label="序号" type="index" align="center" width="60"> </el-table-column>
					<el-table-column min-width="100" v-for="item in Columns" v-bind="item" show-overflow-tooltip>
					</el-table-column>
					<el-table-column label="层级" width="80" v-if="form.parentId">
						<template #default="scope">
							<a-tag color="blue" v-if="scope.row.level">{{ scope.row.level }}</a-tag>
							<a-tag color="green" v-else>子级</a-tag>
						</template>
					</el-table-column>
					<el-table-column label="操作" width="140" align="center" fixed="right">
						<template #default="scope">
							<el-button size="small" type="primary" @click="formRef.onOpen(scope.row, 'BP')" class="op_button_css"
								>编辑</el-button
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
			</a-col>
		</a-row>
	</a-card>
	<Form ref="formRef" @successful="formSuccessful()" />
</template>

<script setup>
	import { Empty } from 'ant-design-vue'
	import dictApi from '@/api/dev/bizDictApi'
	import Form from './category/form.vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	const form = reactive({
		searchKey: ''
	})
	const Columns = [
		{
			label: '类目名称',
			prop: 'dictLabel'
		},
		{
			label: '编码值',
			prop: 'dictValue'
		},

		{
			label: '排序',
			prop: 'sortCode',
			width: 80
		}
	]

	const formRef = ref()
	const treeData = ref([])
	const treeFieldNames = { children: 'children', label: 'dictLabel', value: 'id' }

	// 重置
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		query()
	}
	// 加载左侧的树
	const loadTreeData = () => {
		const param = {
			category: 'BP'
		}
		dictApi.dictTree(param).then((res) => {
			if (res.code == 200) {
				treeData.value = res.data
			}
		})
	}

	// 点击树查询
	const treeSelect = (row, node, e) => {
		form.parentId = row.id.toString() || ''
		query()
	}
	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await dictApi.dictDelete([
					{
						id
					}
				])
				if (ret.code == 200) {
					Swall('success', '删除成功')
					query()
					loadTreeData()
				}
			})
			.catch((error) => {})
	}

	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const tableList = ref()
	async function getTableList() {
		const ret = await dictApi.dictPage({
			...form,
			category: 'BP',
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			if (form.parentId) {
				let dataArray = []
				ret.data.records.forEach((item) => {
					const obj = ret.data.records.find((f) => f.id === item.parentId)
					if (!obj) {
						dataArray.push(item)
					}
				})
				if (dataArray.length === 1) {
					ret.data.records.forEach((item) => {
						if (item.id === dataArray[0].id) {
							item.level = '上级'
						}
					})
				}
				dataArray = []
			}
		}
		tableList.value = ret.data.records
		queryParms.total = ret.data.total
	}
	function formSuccessful() {
		getTableList()
		loadTreeData()
	}
	function query() {
		queryParms.page = 1
		getTableList()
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

	onMounted(async () => {
		loadTreeData()
		query()
	})
</script>

<style scoped></style>
