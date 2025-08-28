<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-select
					value-key="id"
					placeholder="请选择类别"
					clearable
					ref="typeSelect"
					filterable
					v-model="form.type"
					style="width: 100%"
				>
					<el-option v-for="(item, index) in typeList" :key="index" :label="item.label" :value="item.name"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="toAdd()">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toEdit(row, 'see')"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="序号" type="index" align="center" width="60"></el-table-column>
			<el-table-column label="类别" prop="TypeText" width="200"></el-table-column>
			<el-table-column label="图片" width="160">
				<template #default="scope">
					<el-image
						v-if="scope.row.imageUrl"
						fit="contain"
						:src="scope.row.imageUrl"
						@click="previewImage(scope.row)"
					></el-image>
				</template>
			</el-table-column>

			<el-table-column label="描述" prop="memo"></el-table-column>
			<el-table-column label="权重" prop="sortIndex" width="100"></el-table-column>
			<el-table-column label="操作" width="100">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>

					<!-- <el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css"> 删除 </el-button> -->
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager,jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<el-drawer v-model="drawer" :with-header="false" size="1100" @close="resetInfo">
			<jk-form-area title="电子名片图片" v-model="actionType" @save="save">
				<el-form ref="ecardForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="类别" required>
								<el-select
									value-key="id"
									placeholder="请选择"
									clearable
									ref="mySelect"
									remote
									filterable
									v-model="formData.type"
									style="width: 100%"
								>
									<el-option
										v-for="(item, index) in typeList"
										:key="index"
										:label="item.label"
										:value="item.name"
									></el-option>
								</el-select>
							</jk-form-item>

							<jk-form-item label="权重">
								<el-input v-model="formData.sortIndex"></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="描述" colspan="5">
								<el-input v-model="formData.memo" type="textarea" :autosize="{ minRows: 3 }"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="图片" colspan="5">
								<XnImageUpload isReplace :sizeMax="1" v-model="formData.image"></XnImageUpload>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</jk-form-area>
		</el-drawer>

		<el-dialog v-model="dialogVisible">
			<img :src="imageUrl" alt="Preview Image" style="width: 100%" />
		</el-dialog>
	</div>
</template>

<script setup>
	import { ref } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { imagePage, imageAdd, imageEdit, imageDelete } from '@/api/yun/card'

	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))

	const typeList = ref([
		{ name: 'banner', label: '名片图片' },
		{ name: 'person', label: '个人信息' },
		{ name: 'yewu', label: '业务介绍' },
		{ name: 'gongsi', label: '公司介绍' },
		{ name: 'zhengshu', label: '获奖证书' },
		{ name: 'zizhi', label: '资质证书' },
		{ name: 'zixin', label: '资信证书' },
		{ name: 'xiangmu', label: '项目图展示' }
	])
	const typeDict = ref({
		banner: '名片图片',
		person: '个人信息',
		yewu: '业务介绍',
		gongsi: '公司介绍',
		zhengshu: '获奖证书',
		zizhi: '资质证书',
		zixin: '资信证书',
		xiangmu: '项目图展示'
	})
	const drawer = ref(false)
	const formData = ref({})

	// 图片预览
	const dialogVisible = ref(false)
	const imageUrl = ref('')
	function previewImage(row) {
		if (row.imageUrl) {
			dialogVisible.value = true
			imageUrl.value = row.imageUrl
		}
	}

	function imageLeave() {
		dialogVisible.value = false
		imageUrl.value = ''
	}
	const queryParms = reactive({
		size: 20,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		type: ''
	})

	const baseUrl = import.meta.env.VITE_API_BASEURL

	const actionType = ref()
	const tableList = ref()

	async function getTableList() {
		const ret = await imagePage({
			type: form.value.type || undefined,
			sortField: 'sortIndex',
			sortOrder: 'ASCEND',
			size: queryParms.size,
			current: queryParms.page
		})
		tableList.value = ret.data.records.map((item) => {
			item.imageUrl = item.image ? `${baseUrl}/api/webapp/dev/file/download?id=${item.image}` : ''
			item.TypeText = typeDict.value[item.type] || ''

			return item
		})

		queryParms.total = ret.data.total
	}

	// -----------------------检索部分结束--------------------------

	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await imageDelete([{ id: id }])
			if (ret.code == 200) {
				Swall('success', '操作成功')
				query()
			} else {
				Swall('error', ret.msg)
			}
		})
	}
	function reset() {
		form.value = {
			keyWord: ''
		}
		query()
	}

	watch(
		() => actionType.value,
		(newVal, oldVal) => {}
	)

	function toAdd() {
		drawer.value = true
		actionType.value = 'add'

		formData.value = {}
	}
	async function toEdit(row, type) {
		drawer.value = true
		actionType.value = type
		formData.value = row

		// await getDetail(row.id)
	}

	async function getDetail(id) {}

	// 保存
	async function save() {
		let data = { ...formData.value }
		if (!data.type) {
			Swall('error', '请选择分类')
			return false
		}
		const ret = actionType.value == 'edit' ? await imageEdit(data) : await imageAdd(data)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			resetInfo()
		} else {
			Swall('error', ret.msg)
		}
	}
	async function query() {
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

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
		await getTableList()
	}

	function setItems(item) {
		console.log('item', item)
	}

	onMounted(async () => {
		await query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
