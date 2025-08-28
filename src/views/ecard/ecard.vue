<template>
	<div class="ecardContainer app-container style-fmt">
		<el-form :model="formEcard" ref="formEcard" label-width="80px" inline size="default">
			<el-form-item size="default">
				<div style="width: 200px">
					<el-input
						v-model="formEcard.searchKey"
						@clear="keywordsClear()"
						placeholder="请输入关键词"
						clearable
					></el-input>
				</div>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="doSearch">搜索</el-button>

				<el-button @click="doRefresh">重置</el-button>

				<el-button @click="clickDel">删除</el-button>
			</el-form-item>
		</el-form>

		<el-drawer v-model="drawerVisible" :with-header="false" :size="1100" :destroy-on-close="true" @close="handleClose">
			<jk-form-area title="名片详情" v-model="actionType" @save="save" :disabled="actionType == 'see'">
				<el-form ref="ecardForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<jk-form>
						<tr>
							<jk-form-item label="姓名">
								<el-input disabled v-model="detail.userName"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="类型">
								<el-input disabled v-model="detail.netUrl"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="手机号码">
								<el-input disabled v-model="detail.phone"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="手机号码2">
								<el-input v-model="detail.postalCode"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="职务名称">
								<el-input v-model="detail.position"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="自定义头衔">
								<el-input v-model="detail.proHonors"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="公司地址">
								<el-input v-model="detail.perWeiXinUrl"></el-input>
							</jk-form-item>
						</tr>
						<tr v-if="detail.cardImgUrl">
							<jk-form-item label="">
								<img class="wxQrcode" :src="detail.cardImgUrl" style="width: 132px" />
							</jk-form-item>
						</tr>
						<tr v-if="unbindVisible">
							<jk-form-item label="解绑"
								><el-button type="warning" plain @click="unbindEcard()" style="margin: 6px; display: flex"
									>解绑电子名片</el-button
								></jk-form-item
							>
						</tr>
					</jk-form>
				</el-form>
			</jk-form-area>
		</el-drawer>

		<div class="content">
			<div class="tableBox">
				<el-table
					ref="selection"
					class="ecardTable"
					style="width: 96%"
					border
					highlight-current-row
					:data="tableData"
					@selection-change="handleSelectionChange"
					@size-change="handleSizeChange"
				>
					<el-table-column type="selection" prop="cardId" width="60" />

					<el-table-column label="用户名" prop="userName" />
					<el-table-column label="手机1" prop="phone" />
					<el-table-column label="手机2" prop="postalCode" />
					<el-table-column label="邮箱" prop="email" />
					<el-table-column label="职位" prop="position" />
					<el-table-column label="创建时间" prop="createTime" sortable>
						<template #default="scope">
							{{ $moment(scope.row.createTime).format('YYYY-MM-DD HH:mm') }}
						</template>
					</el-table-column>

					<el-table-column label="操作" prop="Operation" width="100">
						<template #default="scope">
							<el-button type="primary" size="small" @click="clickEdit(scope.row, 'see')">查看</el-button>
						</template>
					</el-table-column>
				</el-table>

				<!-- 分页 -->
				<el-pagination
					background
					layout="total, prev, pager, next, sizes"
					:current-page="current"
					:page-size="size"
					:total="total"
					@current-change="handleCurrentChange"
					@size-change="handleSizeChange"
				/>
			</div>
		</div>
	</div>
</template>

<script setup>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import { getEcardsList, getEcardByCardid, updateEcards, deleteEcards, unBindEcardX } from '@/api/yun/card'
	import tool from '@/utils/tool'

	// const deptDictionary = tool.data.get('deptDictionary')
	// const userDictionary = tool.data.get('userDictionary')
	// const userdataInfo = tool.data.get('USER_INFO')

	const cardId = ref(0)
	const drawerVisible = ref(false)

	// 详情
	const detail = ref()
	const unbindVisible = ref(true)
	const selectedId = ref(0)
	const selectedLen = ref(0)
	const tableData = ref([])
	const proHonorsArr = ref([])
	const perCardPreview = ref([])
	const cardImgPreview = ref([])
	const formEcard = ref({
		searchKey: ''
	})
	const size = ref(30)
	const current = ref(1)
	const total = ref(0)
	const actionType = ref('')

	async function getList() {
		// 获取列表
		let data = {
			searchKey: formEcard.value.searchKey || undefined,
			size: size.value,
			current: current.value
		}

		const ret = await getEcardsList(data)
		if (ret.code === 200) {
			tableData.value = ret.data.records
			total.value = ret.data.total
		} else {
			ElMessage.error(ret.data.message)
		}
	}

	function clickEdit(params, type) {
		actionType.value = type
		getByCardid(params.cardId)
	}
	// 关闭dialog
	function handleClose() {
		proHonorsArr.value = []
	}
	// 名片详情
	async function getByCardid(cardid) {
		const data = {
			cardId: cardid
		}
		const ret = await getEcardByCardid(data)
		if (ret.code == 200) {
			detail.value = ret.data
			// 自定义头衔
			if (ret.data.proHonors && ret.data.proHonors !== null) {
				const arr = ret.data.proHonors.split(' ')
				proHonorsArr.value = arr.filter((d) => d)
			}

			let perCardPreview = [],
				cardImgPreview = []
			// 纸质名片扫描件
			if (ret.data.perCardUrl && ret.data.perCardUrl !== null) {
				perCardPreview.push(ret.data.perCardUrl)
				perCardPreview.value = perCardPreview
			}
			// 名片照片
			if (ret.data.cardImgUrl && ret.data.cardImgUrl !== null) {
				cardImgPreview.push(ret.data.cardImgUrl)
				cardImgPreview.value = cardImgPreview
			}

			drawerVisible.value = true
		} else {
			ElMessage.error(res.data.message)
		}
	}

	// 解绑名片
	async function unbindEcard() {
		const data = {
			userId: detail.value.userId
		}

		const ret = await unBindEcardX(data)
		if (ret.code === 200) {
			Swall('success', '解绑成功')
		} else {
			Swall('error', ret.msg)
		}
	}
	function handleCurrentChange(val) {
		current.value = val
		getList()
	}

	// 修改分页大小
	function handleSizeChange(val) {
		size.value = val

		getList()
	}
	function handleSelectionChange(params) {
		selectedLen.value = params.length
		if (params.length === 1) {
			selectedId.value = params[0].cardId
		}
		if (params.length > 1) {
			selectedId.value = []
			params.map((item) => {
				selectedId.value.push(item.cardId)
			})
		}
	}

	// 删除
	async function clickDel() {
		let Ids = []
		if (typeof selectedId.value === 'number' || (typeof selectedId.value === 'string' && selectedId.value > 0)) {
			Ids.push({
				cardId: selectedId.value
			})
		} else if (typeof selectedId.value === 'object') {
			// 多选
			const result = selectedId.value.map((item) => {
				return {
					cardId: item
				}
			})
			Ids = result
		} else {
			ElMessage.error('请确认需要删除的名片')
			return
		}
		// 删除传参
		const data = Ids
		const ret = await deleteEcards(data)
		if (ret.code === 200) {
			Swall('success', '操作成功')
			getList()
		} else {
			Swall('error', ret.data.message)
		}
	}

	// 查询
	function doSearch() {
		getList()
	}
	function doRefresh() {
		keywordsClear()
	}

	function keywordsClear() {
		formEcard.value.searchKey = ''
		getList()
	}

	// 只修改分公司名片，类型写死  PARTNER
	async function save() {
		const data = {
			cardId: detail.value.cardId,
			postalCode: detail.value.postalCode,
			position: detail.value.position,
			proHonors: detail.value.proHonors,
			perWeiXinUrl: detail.value.perWeiXinUrl,
			netUrl: 'PARTNER'
		}
		const ret = await updateEcards(data)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			drawerVisible.value = false
			getList()
		} else {
			Swall('error', ret.data.message)
		}
	}

	onMounted(async () => {
		await getList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.ecardContainer {
		.ecardDrawer .el-form-item {
			margin-bottom: 2px !important;
		}
	}
</style>
