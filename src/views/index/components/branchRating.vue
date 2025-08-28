<template>
	<a-card title="分公司评级" :bordered="false" @click="goRating" class="cursor-pointer">
		<h3 class="mt-[-15px] text-[#666] text-[14px]">
			<span v-if="formData.fillSeason" class="mr-4">{{ formData.fillSeason }}</span>
		</h3>
		<div class="timeline-div">
			<dv-scroll-board :config="config" style="height: 290px; width: 100%" />
		</div>
	</a-card>
</template>

<script setup name="headquartersOnline">
	import { ref, onMounted, reactive } from 'vue'
	import branchRatingApi from '@/api/personnelManage/branchRatingApi'
	import branchRatingApi2 from '@/api/hr/branchRatingApi'
	import moment from 'moment'

	const tableList = ref([])
	const config = reactive({
		header: ['分公司名称/经营范围', '区域经理', '总分', '级别'],
		data: [],
		index: true,
		rowNum: 7,
		columnWidth: [50, 190],
		headerBGC: '#f5f5f5',
		oddRowBGC: '#FFFFFF',
		evenRowBGC: '#EAF2E2',
		align: ['center'],
		indexHeader: '序号'
	})

	const formData = ref({
		fillSeason: ''
	})
	// 查询数据
	const getList = async () => {
		const res = await branchRatingApi.getShowList({})
		if (res.code === 200 && res.data?.length) {
			formData.value.fillSeason = res.data[0].fillSeason
			tableList.value = res.data.map((v) => {
				return [`${v.branchName}${v.branchScope ? ' / ' + v.branchScope : ''}`, v.areaManager, v.totalScore, v.level]
			})
			config.data = tableList.value
		} else {
			getList2()
		}
	}
	const getList2 = async () => {
		const res = await branchRatingApi2.getCurPublic()
		if (res.code === 200) {
			formData.value.year = res.data.year
			formData.value.quarter = res.data.quarter
		}
		const ret = await branchRatingApi2.list({
			...formData.value
		})
		if (ret.code === 200) {
			tableList.value = ret.data.map((v) => {
				return [v.name, v.areaManager, v.totalScore, v.level]
			})
			config.data = tableList.value
		}
	}
	const router = useRouter()
	function goRating() {
		router.push('/hr/personnelManage/branchRatingFill')
	}
	onMounted(() => {
		// 进来后执行查询
		getList()
	})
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
	:deep().dv-scroll-board .header .header-item:nth-child(1) {
		padding: 0 !important;
	}
	:deep().dv-scroll-board .header .header-item:last-child {
		min-width: 60px;
	}
</style>
