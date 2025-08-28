<template>
	<a-card
		:tab-list="tabListNoTitle"
		:active-tab-key="noTitleKey"
		@tabChange="(key) => onTabChange(key, 'noTitleKey')"
		:bordered="false"
		style="height: 410px; overflow: hidden"
	>
		<template #tabBarExtraContent><a @click="goMore">更多</a></template>
		<div class="timeline-div" v-if="noTitleKey == 'news'">
			<div v-if="newsOne && newsOne.isTop" class="cms-top" @click="leaveFor(newsOne.id)">
				<img v-if="newsOne.coverPhoto" :src="newsOne.coverPhoto" class="cms-cover" />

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
		<div v-else>
			<notice ref="cardNotice" class="mb-2" />
		</div>
	</a-card>
</template>

<script setup name="indexNews">
	import notice from './notice.vue'
	import router from '@/router'
	import { onMounted } from 'vue'
	import moment from 'moment'
	import tool from '@/utils/tool'
	const userInfo = tool.data.get('USER_INFO')
	const newsList = ref([])
	const newsOne = ref({})
	import { getCmsArticlePage, getCmsArticleListpage } from '@/api/yun/cms'

	const noTitleKey = ref('news')
	const tabListNoTitle = [
		{
			key: 'news',
			tab: '新闻'
		},
		{
			key: 'app',
			tab: '公告'
		}
	]
	const onTabChange = (value, type) => {
		noTitleKey.value = value
	}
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
		const retTop = await getCmsArticlePage({ type: '新闻' })

		if (retTop.code == 200) {
			let newsTop = retTop.data.records.filter((v) => v.isTop == 1)

			if (newsTop && newsTop.length) {
				newsOne.value = newsTop[0]
				newsOne.value.timeText = newsOne.value.createTime && moment(newsOne.value.createTime).format('YYYY-MM-DD')
			}
		}

		console.log('newsOne.value', newsOne.value)
	}
	const getCmsList = async () => {
		const params = {
			current: 0,
			size: 5,
			isAuth: 1,
			isShelf: 1,
			listIds: [userInfo.id, userInfo.orgId],
			type: '新闻'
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
