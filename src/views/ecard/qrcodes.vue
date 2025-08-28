<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词" @keyup.enter.native="query" clearable></el-input>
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
			<el-table-column label="姓名" prop="userName"></el-table-column>

			<el-table-column label="图片" width="100">
				<template #default="scope">
					<el-image
						v-if="scope.row.qrCode"
						fit="contain"
						:src="scope.row.qrCode"
						@click="previewImage(scope.row)"
					></el-image>
				</template>
			</el-table-column>
			<el-table-column label="部门" prop="deptName"></el-table-column>
			<el-table-column label="创建时间" prop="createTime"></el-table-column>
			<el-table-column label="操作" width="200">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>

					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css"> 删除 </el-button>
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
			<jk-form-area title="电子名片二维码" v-model="actionType" :type="formType" @save="save">
				<el-form ref="ecardForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="姓名" required>
								<el-select
									value-key="id"
									placeholder="请选择"
									clearable
									ref="mySelect"
									remote
									filterable
									v-model="formData.name"
									@change="setItems"
									style="width: 100%"
								>
									<el-option
										v-for="(item, index) in allUserList"
										:key="index"
										:label="`${item.name} - ${item.positionName}`"
										:value="item"
									></el-option>
								</el-select>
							</jk-form-item>

							<jk-form-item label="部门">
								<el-input v-model="formData.deptName"></el-input>
							</jk-form-item>
						</tr>

						<tr v-if="formData.qrCode">
							<jk-form-item label="图片" colspan="5">
								<el-image :src="formData.qrCode" style="display: flex; width: 200px"></el-image>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</jk-form-area>
		</el-drawer>

		<el-dialog v-model="dialogVisible" :title="imageTitle" style="text-align: center">
			<img :src="imageUrl" alt="Preview Image" style="width: 400px" />
		</el-dialog>
	</div>
</template>

<script setup>
	import { ref } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { qrCodePage, createQRCode, qrCodeEdit, qrCodeDelete } from '@/api/yun/card'

	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))
	const allUserList = ref(tool.data.get('allUserList'))

	const drawer = ref(false)
	const formData = ref({})
	const formType = ref('work')
	// 图片预览
	const dialogVisible = ref(false)
	const imageUrl = ref('')
	const imageTitle = ref('')
	function previewImage(row) {
		if (row.qrCode) {
			dialogVisible.value = true
			imageTitle.value = row.userName + '的电子名片二维码'
			imageUrl.value = row.qrCode
		}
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
		const ret = await qrCodePage({
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		tableList.value = ret.data.records.map((item) => {
			item.name = item.userName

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
			const ret = await qrCodeDelete([{ id: id }])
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
		formType.value = 'work'

		drawer.value = true
		actionType.value = 'add'

		formData.value = {}
	}
	async function toEdit(row, type) {
		formType.value = 'flow'

		drawer.value = true
		actionType.value = type
		formData.value = row
		console.log('formData.value', formData.value)
		// await getDetail(row.id)
	}

	async function getDetail(id) {}

	// 保存
	async function save() {
		let data = { ...formData.value }
		if (!formData.value.userId) {
			Swall('error', '请选择用户')
			return
		}
		let ret
		if (actionType.value != 'edit') {
			ret = await createQRCode(data)
		}

		if (ret && ret.code == 200) {
			Swall('success', '操作成功')
			resetInfo()
		} else {
			Swall('error', '操作失败')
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
		formData.value.userId = item.id
		formData.value.userName = item.name
		formData.value.phone = item.phone
		formData.value.deptName = item.firstOrgName
	}

	onMounted(async () => {
		await query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
