<template>
	<a-card title="企业资质" :bordered="false">
		<div class="timeline-div">
			<dv-scroll-board :config="config" style="height: 290px; width: 100%" />
		</div>
	</a-card>
</template>

<script setup name="headquartersOnline">
	import { ref, onMounted, reactive } from 'vue'
	import ziZhiApi from '@/api/info/ziZhiApi'
	import tool from '@/utils/tool'

	const tableList = ref([])

	onMounted(() => {
		// 进来后执行查询
		getList()
	})
	const config = reactive({
		header: ['公司名称', '资质类别', '资质等级'],
		data: [],
		index: true,
		rowNum: 7,
		columnWidth: [50],
		headerBGC: '#f5f5f5',
		oddRowBGC: '#FAFAFA',
		evenRowBGC: '#FFFFFF',
		align: ['center'],
		hoverPause: true
	})

	// 查询数据
	const getList = async () => {
		const ret = await ziZhiApi.page({
			size: 20,
			current: 0
		})
		if (ret.code === 200) {
			tableList.value = ret.data.records.map((v) => {
				return [
					`<span title="${v.company}">${v.company}</span>`,
					v.type,
					`<span title="${v.ziZhiName}">${v.ziZhiName}</span>`
				]
			})
			config.data = tableList.value
		}
	}
</script>
<style scoped>
	.cms-row {
		display: flex;
		justify-content: space-between;
		margin-top: 6px;
		font-size: 16px;
	}
	.cms-row:hover {
		color: var(--primary-color);
	}
	.cms-title {
		width: 77%;
		cursor: pointer;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	:deep() .dv-scroll-board .header {
		background-color: rgb(250, 250, 250);
		color: black;
		border: 1px solid rgb(240, 240, 240);
		border-radius: 1px;
	}
	:deep().dv-scroll-board .rows {
		color: black;
	}
</style>
