<template>
	<div class="timeline-div">
		<div v-if="newsOne && newsOne.coverPhoto" class="cms-top" @click="leaveFor(newsOne.id)">
			<img :src="newsOne.coverPhoto" class="cms-cover" />

			<div class="cms-cover-title cms-row" style="margin-top: 24px">
				<span class="cms-title"
					><el-tag effect="dark" type="" style="margin-right: 8px">置顶</el-tag>{{ newsOne.title }}</span
				>

				<span>{{ newsOne.timeText }}</span>
			</div>
		</div>
		<div :key="item.id" v-for="item in newsList">
			<div v-if="item.isTop !== 1" @click="leaveFor(item.id)" class="cms-row">
				<span class="cms-title">{{ item.title }}</span>

				<span>{{ item.timeText }}</span>
			</div>
		</div>
	</div>
</template>

<script setup name="indexNotice">
	import router from '@/router'
	import { onMounted } from 'vue'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { getCmsArticlePage, getCmsArticleListpage } from '@/api/yun/cms'

	const userInfo = tool.data.get('USER_INFO')
	const newsList = ref([])
	const newsOne = ref({})

	onMounted(async () => {
		// 进来后执行查询
		await getCmsList()
	})
	// 是否展示更多按钮
	const displayMore = () => {
		return userInfo.roleCodeList && userInfo.roleCodeList.toString().indexOf('superAdmin') !== -1
	}
	// 查询数据

	const getCmsTop = async () => {
		const retTop = await getCmsArticlePage({ type: '公告' })

		if (retTop.code == 200) {
			let newsTop = retTop.data.records.filter((v) => v.isTop == 1)

			if (newsTop && newsTop.length) {
				newsOne.value = newsTop[0]
			}
		}
	}

	const getCmsList = async () => {
		const params = {
			current: 0,
			size: 5,
			isAuth: 1,
			isShelf: 1,
			listIds: [userInfo.id, userInfo.orgId],
			type: '公告'
		}
		const ret = await getCmsArticleListpage(params)
		if (ret.code === 200) {
			newsList.value = ret.data.records.map((item) => {
				item.timeText = item.createTime && moment(item.createTime).format('YYYY-MM-DD')

				return item
			})
		}

		let topTmp = newsList.value.filter((v) => v.isTop == 1)
		if (topTmp && topTmp.length) {
			newsOne.value = topTmp[0]
		}
	}
	// 跳转
	const goMore = () => {
		router.push({ name: 'cmsLiebiao' })
	}
	const leaveFor = (id) => {
		router.push({
			path: '/cms/detail',
			query: {
				id: id
			}
		})
	}
</script>
<style scoped>
	.cms-top {
		font-size: 16px;
		cursor: pointer;
	}
	.cms-cover {
		cursor: pointer;
		width: 100%;
		height: 150px;
		object-fit: cover;
		flex: 1;
	}
	.cms-cover-title:hover {
		color: var(--primary-color);
	}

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
</style>
