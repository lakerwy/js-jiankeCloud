<template>
	<a-card title="年报展示" :bordered="false" style="min-height: 378px">
		<!-- <template #extra><a @click="goMore">更多</a></template> -->
		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			max-height="300px"
			size="small"
		>
			<el-table-column label="序号" type="index" align="center" width="50"> </el-table-column>
			<el-table-column
				v-for="item in Columuns"
				:label="item.title"
				:prop="item.dataIndex"
				:width="item.width"
				showOverflowTooltip
			>
			</el-table-column>
		</el-table>
	</a-card>
</template>

<script setup name="carOnline">
	import companyApi from '@/api/administration/companyApi'
	import router from '@/router'
	const tableList = ref([])
	const Columuns = ref([
		{
			title: '公司名称',
			dataIndex: 'companyName',
			width: '250'
		},
		{
			title: '公司类型',
			dataIndex: 'type'
		},

		{
			title: '公示状态',
			dataIndex: 'certNo'
		}
	])
	async function getTableList() {
		const ret = await companyApi.page({
			size: 100,
			current: 0
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
		}
	}
	// 跳转
	const goMore = () => {
		router.push({ path: '/administration/annualReport' })
	}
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
