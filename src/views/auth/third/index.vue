<template>
	<el-form ref="searchFormRef" name="advanced_search" class="ant-advanced-search-form">
		<el-row :gutter="24">
			<el-col :span="8">
				<el-form-item label="关键字" name="searchKey">
					<el-input v-model="searchFormState.searchKey" placeholder="请输入用户名或昵称关键词"></el-input>
				</el-form-item>
			</el-col>
			<el-col :span="8">
				<el-form-item label="分类" name="category">
					<el-select v-model="searchFormState.category" placeholder="请选择分类">
						<el-option v-for="item in categoryOptions" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
				</el-form-item>
			</el-col>
			<el-col :span="6">
				<el-button type="primary" @click="table.refresh(true)">查询</el-button>
				<el-button style="margin: 0 8px" @click="reset">重置</el-button>
			</el-col>
		</el-row>
	</el-form>

	<s-table
		ref="table"
		:columns="columns"
		:data="loadData"
		:alert="false"
		bordered
		:row-key="(record) => record.id"
		:tool-config="toolConfig"
	>
		<template #bodyCell="{ column, record }">
			<template v-if="column.dataIndex === 'avatar'">
				<el-avatar :src="record.avatar" style="margin-bottom: -5px; margin-top: -5px" />
			</template>
			<template v-if="column.dataIndex === 'category'">
				{{ $TOOL.dictTypeData('THIRD_CATEGORY', record.category) }}
			</template>
		</template>
	</s-table>
</template>

<script setup name="authThird">
	import thirdApi from '@/api/auth/thirdApi'
	import tool from '@/utils/tool'
	let searchFormState = reactive({})
	const searchFormRef = ref()
	const table = ref()
	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	const columns = [
		{
			title: '头像',
			dataIndex: 'avatar',
			align: 'center',
			width: '80px'
		},
		{
			title: '姓名',
			dataIndex: 'name',
			ellipsis: true
		},
		{
			title: '昵称',
			dataIndex: 'nickname',
			ellipsis: true
		},
		{
			title: '性别',
			dataIndex: 'gender',
			width: '100px'
		},
		{
			title: '分类',
			dataIndex: 'category'
		},
		{
			title: '创建时间',
			dataIndex: 'createTime',
			ellipsis: true,
			sorter: true
		}
	]
	const loadData = (parameter) => {
		return thirdApi.thirdPage(Object.assign(parameter, searchFormState)).then((res) => {
			return res
		})
	}
	// 重置
	const reset = () => {
		searchFormState.searchKey = ''
		searchFormState.category = ''
		table.value.refresh(true)
	}
	// 分类
	const categoryOptions = tool.dictList('THIRD_CATEGORY')
</script>
