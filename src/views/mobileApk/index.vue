<template>
	<div class="app-container style-fmt">
		<div style="width: 500px">
			<el-form :model="form" inline size="default">
				<el-form-item>
					<el-input v-model="formData.version" placeholder="请输入版本号"></el-input>
				</el-form-item>
			</el-form>
			<a-upload-dragger :show-upload-list="false" :custom-request="customRequestLocal">
				<p class="ant-upload-drag-icon">
					<inbox-outlined></inbox-outlined>
				</p>
				<p class="ant-upload-text">单击或拖动文件到此区域进行上传</p>
				<p class="ant-upload-hint">支持单个上传</p>
			</a-upload-dragger>
		</div>
		<el-table :data="tableList" border>
			<el-table-column label="序号" type="index" width="60"> </el-table-column>
			<el-table-column label="包名的hash值" prop="hashvalue" show-overflow-tooltip> </el-table-column>
			<el-table-column label="版本号" prop="version"> </el-table-column>
			<el-table-column label="包路径" prop="packageUrl" width="500"> </el-table-column>
			<el-table-column label="操作" width="180">
				<template #default="scope">
					<el-button size="small" type="primary" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
		<el-drawer v-model="drawer" title="上传安装包" size="20%" @closed="resetInfo">
			<el-form>
				<el-form-item label="版本号">
					<el-input v-model="formData.version"></el-input>
				</el-form-item>
				<el-form-item label="安装包" prop="sex"> </el-form-item>
				<el-form-item style="float: right">
					<el-button type="primary" @click="save">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>
	</div>
</template>

<script setup>
	import { uploadPackage } from '@/api/upload'
	import mobileApkApi from '@/api/info/mobileApkApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: ''
	})
	const actionType = ref()
	const tableList = ref()
	const Upload = ref()
	const fileList = ref()
	async function getTableList() {
		const ret = await mobileApkApi.page({
			sortField: 'version',
			sortOrder: 'DESCEND',
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
				v.makeTime = v.makeTime && moment(v.makeTime).format('YYYY-MM-DD')
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await mobileApkApi.delete([{ id }])
				if (ret.code == 200) {
					Swal({
						icon: 'success',
						text: '操作成功',
						button: false,
						timer: 1000
					})
					query()
				}
			})
			.catch(() => {})
	}
	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}
	function handleSuccess(response, file, fileList) {
		console.log('response', response)
	}
	async function toEdit(id, type) {
		actionType.value = type
		drawer.value = true
		await getDetail(id)
	}
	async function getDetail(id) {
		const ret = await mobileApkApi.detail({ id })
		if (ret.code == 200) {
			formData.value = ret.data
		}
	}
	// 上传本地文件
	const customRequestLocal = (data) => {
		if (!formData.value.version) {
			Swall('error', '请先输入版本号')
		}
		const fileData = new FormData()
		fileData.append('file', data.file)
		fileData.append('version', formData.value.version)
		mobileApkApi.uploadPackage(fileData).then((ret) => {
			if (ret.code == 200) {
				Swall('success', '上传成功')
				query()
			}
		})
	}
	function query() {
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
	// 抽屉部分
	const formData = ref({})
	const drawer = ref(false)

	function add() {
		resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		const ret =
			actionType.value == 'edit' ? await mobileApkApi.edit(formData.value) : await mobileApkApi.add(formData.value)
		if (ret.code == 200) {
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			drawer.value = false
			query()
		}
	}
	function resetInfo() {
		Object.keys(formData.value).forEach((key) => {
			formData.value[key] = null
			if ((key = 'id')) {
				formData.value[key] = undefined
			}
		})
	}
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
