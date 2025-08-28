<template>
	<a-card title="报销展示" :bordered="false">
		<!-- <template #extra><a @click="goMore">更多</a></template> -->
		<el-table :data="tableList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }" size="small">
			<el-table-column label="序号" type="index" align="center" width="50"> </el-table-column>
			<el-table-column
				v-for="item in Columuns"
				:label="item.title"
				:prop="item.dataIndex"
				:width="item.width"
				showOverflowTooltip
			>
			</el-table-column>
			<el-table-column label="操作" width="80" align="center" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toSee(scope.row, 'see')" class="op_button_css">查看</el-button>
				</template>
			</el-table-column>
		</el-table>
	</a-card>
	<el-drawer v-model="visible" :with-header="false" @closed="resetInfo">
		<p>123</p>
	</el-drawer>
</template>

<script setup name="carOnline">
	import companyApi from '@/api/administration/companyApi'
	import router from '@/router'
	const tableList = ref([])
	const visible = ref(false)
	const Columuns = ref([
		{
			title: '部门名称',
			dataIndex: 'companyName'
		},
		{
			title: '费用期间',
			dataIndex: 'type'
		}
	])
	async function getTableList() {
		const ret = await companyApi.page({
			size: 100,
			current: 0
		})
		if (ret.code == 200) {
			// tableList.value = ret.data.records
		}
	}

	function resetInfo() {}
	onMounted(() => {
		getTableList()
	})
</script>
<style scoped>
	.imgClass:hover {
		transform: scale(1.05);
		cursor: pointer;
	}
</style>
