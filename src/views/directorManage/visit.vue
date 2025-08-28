<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入目的"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<!-- <el-button type="primary" @click="add">新增</el-button> -->
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<el-table :data="tableList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }">
			<el-table-column label="序号" type="index" width="60"> </el-table-column>
			<el-table-column label="外访目的" prop="purpose" show-overflow-tooltip> </el-table-column>
			<el-table-column label="外访单位" prop="unit" show-overflow-tooltip> </el-table-column>
			<el-table-column label="出发时间" prop="goTime"> </el-table-column>
			<el-table-column label="出发地点" prop="goLocation"> </el-table-column>
			<el-table-column label="状态">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="320">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see', 'PLAN')" class="op_button_css"
						>查看计划</el-button
					>
					<el-button
						size="small"
						type="primary"
						v-if="scope.row.status == processStatus.COMPLETED"
						@click="toEdit(scope.row, 'see', 'SUM')"
						class="op_button_css"
						>编辑总结</el-button
					>

					<el-button
						size="small"
						type="success"
						v-if="scope.row.status == processStatus.COMPLETED"
						@click="toCopy(scope.row)"
						class="op_button_css"
						>抄送总结</el-button
					>
					<!-- <el-button
						v-if="scope.row.status == processStatus.COMPLETED"
						size="small"
						type="danger"
						@click="del(scope.row.id)"
						class="op_button_css"
						>删除</el-button
					> -->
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

		<!-- 查看计划 -->
		<a-drawer
			v-model:visible="drawer"
			:with-header="false"
			:width="1100"
			@close="resetInfo"
			:destroy-on-close="true"
			:closable="false"
		>
			<!-- <el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo" :destroy-on-close="true"> -->
			<div style="padding: 10px 0 0 30px">
				<div style="margin-bottom: 10px">
					<el-button type="primary" class="el-icon-circle-check" @click="save('PLAN')" v-if="actionType !== 'see'">
						保存</el-button
					>
					<el-button type="warning" @click="actionType = 'see'" v-if="actionType !== 'see' && actionType !== ''">
						取消</el-button
					>
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
						v-if="actionType == 'see'"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<viewPage :value="formData" ref="ComponentPageRef"></viewPage>
			</div>
			<!-- </el-drawer> -->
		</a-drawer>

		<!-- 编辑总结 -->
		<a-drawer v-model:visible="sumDrawer" :with-header="false" :width="1100" :destroy-on-close="true" :closable="false">
			<div style="padding: 10px 0 0 30px">
				<div style="margin-bottom: 10px">
					<el-button v-if="actionType !== 'see'" type="primary" class="el-icon-circle-check" @click="save('SUM')">
						保存</el-button
					>
					<el-button v-if="actionType !== 'see' && actionType !== ''" type="warning" @click="actionType = 'see'">
						取消</el-button
					>
					<el-button
						v-if="actionType == 'see'"
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>

				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>外访总结单</h2>
					</div>
					<div class="pra-line"></div>
					<h4>基本信息 Basic Information</h4>

					<el-form label-position="top" label-width="80px" size="large" :disabled="actionType == 'see'">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell required" width="140px">
											<div class="static-content-item">外访目的</div>
										</td>
										<td>
											<el-input placeholder="明确本次出访目的" v-model="formData.sumPurpose"></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">抄送人员</div>
										</td>
										<td>
											<JkUserSelect disabled v-model="formData.person"></JkUserSelect>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">附件</div>
										</td>
										<td>
											<XnNewUpload v-model="formData.fileId"></XnNewUpload>
										</td>
									</tr>
								</tbody>
							</table>
							<h4 class="mt-3">工作总结 Work Summary</h4>
							<div style="border: 1px solid #ccc" class="table-container">
								<Toolbar
									:editor="editorRef"
									:defaultConfig="toolbarConfig"
									:mode="mode"
									style="border-bottom: 1px solid #ccc"
								/>
								<Editor
									:defaultConfig="editorConfig"
									:mode="mode"
									v-model="formData.sumSummary"
									@onCreated="handleCreated"
									@onChange="handleChange"
									@onDestroyed="handleDestroyed"
									@onFocus="handleFocus"
									@onBlur="handleBlur"
									@customAlert="customAlert"
									@customPaste="customPaste"
								/>
							</div>
						</div>
					</el-form>
				</div>
			</div>
		</a-drawer>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import visitApi from '@/api/info/visitApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import viewPage from '@/views/flw/customform/visit/visit-create.vue'
	import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { processStatus } from '@/utils/constants'

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))

	const isAdmin = computed(() => {
		return userInfo.value.roleCodeList.includes('superAdmin')
	})

	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		searchKey: null,
		limitUserId: ''
	})

	if (!isAdmin.value) form.value.limitUserId = userInfo.value.id

	const processDetailRef = ref()
	const actionType = ref('see')
	const tableList = ref()
	async function getTableList() {
		const ret = await visitApi.page({
			searchKey: form.value.searchKey || undefined,
			limitUserId: form.value.limitUserId || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	//富文本开始
	const editorRef = shallowRef()
	const toolbarConfig = {}
	const mode = ref('default')
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const editorConfig = { placeholder: '', MENU_CONF: {} }
	editorConfig.MENU_CONF['uploadImage'] = {
		server: `${baseUrl}/api/webapp/dev/attachment/fileUpload`,
		fieldName: 'file',
		onSuccess(file, res) {
			// JS 语法
			console.log(`${file.name} 上传成功`, res)
		},
		// 单个文件上传失败
		onFailed(file, res) {
			// JS 语法
			console.log(`${file.name} 上传失败`, res)
		},

		// 上传错误，或者触发 timeout 超时
		onError(file, err, res) {
			// JS 语法
			console.log(`${file.name} 上传出错`, err, res)
		},

		customInsert(res, insertFn) {
			// JS 语法
			// res 即服务端的返回结果
			const data = res.data[0]
			let url = baseUrl + data.url
			let alt = data.name
			// 从 res 中找到 url alt href ，然后插入图片
			insertFn(url, alt, url)
		}
	}
	// 组件销毁时，也及时销毁编辑器，重要！
	onBeforeUnmount(() => {
		const editor = editorRef.value
		if (editor == null) return
		editor.destroy()
	})
	// 编辑器回调函数
	const handleCreated = (editor) => {
		editorRef.value = editor // 记录 editor 实例，重要！
	}
	const handleChange = (editor) => {}
	const handleDestroyed = (editor) => {}
	const handleFocus = (editor) => {}
	const handleBlur = (editor) => {}
	const customAlert = (info, type) => {}
	const customPaste = (editor, event, callback) => {
		// 自定义插入内容
		// editor.insertText('xxx')
		// 返回值（注意，vue 事件的返回值，不能用 return）
		// callback(false) // 返回 false ，阻止默认粘贴行为
		callback(true) // 返回 true ，继续默认的粘贴行为
	}

	//富文本结束
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await visitApi.delete([{ id }])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch(() => {})
	}
	function reset() {
		form.value = {
			searchKey: ''
		}
		query()
	}
	function toExcel() {
		let expList = tableList.value
		const tHeader = [
			'流水号',
			'项目名称',
			'立项编号',
			'项目类型',
			'所属部门',
			'中标时间',
			'登记人',
			'登记时间',
			'中标情况',
			'中标金额(万元)'
		]
		const filterVal = ['sn', 'projectName', 'bidNo', 'type', 'dept', 'bidDate', 'opt', 'optDate', 'states', 'bidPrice']
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	const ComponentPageRef = ref()
	watch(
		() => actionType.value,
		(newVal, oldVal) => {
			nextTick(() => {
				if (ComponentPageRef.value) {
					ComponentPageRef.value.isDisabled = !(newVal == 'edit')
				}
			})
		}
	)
	watchEffect(() => {
		if (actionType.value == 'see') {
			editorRef.value && editorRef.value.disable()
		} else {
			editorRef.value && editorRef.value.enable()
		}
	})

	// 抽屉部分
	const formData = ref({
		paramList: [
			{
				planDate: '',
				visitUnit: '',
				theme: '',
				mainPerson: '',
				type: ''
			}
		],
		materialList: [
			{
				recipient: '',
				recorder: '',
				pen: '',
				folder: '',
				brochure: '',
				souvenir: '',
				other: ''
			}
		]
	})
	const drawer = ref(false)
	const sumDrawer = ref(false)
	async function toEdit(row, type, index) {
		await getDetail(row.id)
		actionType.value = type

		if (row.status == processStatus.COMPLETED) {
			if (index == 'PLAN') {
				drawer.value = true
				sumDrawer.value = false
			} else {
				drawer.value = false
				sumDrawer.value = true
			}
		} else {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		}
	}

	// 抄送总结
	async function toCopy(row) {
		ElMessageBox.confirm('确定抄送吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await visitApi.sendVisitMsg({ id: row.id })

			if (ret.code == 200) {
				Swall('success', '抄送成功')
			} else {
				Swall('error', ret.msg)
			}
		})
	}

	async function getDetail(id) {
		const ret = await visitApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }

			formData.value.materialList = JSON.parse(formData.value.material)
			formData.value.person = JSON.parse(formData.value.person)

			if (!formData.value.sumSummary) {
				formData.value.sumSummary =
					'<h2><strong>工作计划完成情况（对照外访计划工作任务，明确任务完成情况）</strong></h2><p><br></p><p><br></p><h2><strong>工作开展过程记录（出差过程及外访、交流记录）</strong></h2><p><br></p>'
			}
		}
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

	async function save(index) {
		try {
			if (index == 'PLAN') {
				ComponentPageRef.value.getData().then(async (values) => {
					const ret = await visitApi.edit(values)
					if (ret.code == 200) {
						Swall('success', '操作成功')

						drawer.value = false
						query()
					}
				})
			} else {
				// 外访总结单
				tool.checkRequired(['sumPurpose'], formData.value)
				let data = {
					id: formData.value.id,
					sumPurpose: formData.value.sumPurpose,
					fileId: formData.value.fileId,
					sumSummary: formData.value.sumSummary,
					person: JSON.stringify(formData.value.person)
				}

				const ret = await visitApi.summary(data)
				if (ret.code == 200) {
					Swall('success', '操作成功')
					sumDrawer.value = false
					query()
				}
			}
		} catch (error) {}
	}
	function resetInfo() {
		drawer.value = false
		sumDrawer.value = false
		Object.keys(formData.value).forEach((key) => {
			formData.value[key] = null
			if ((key = 'paramList')) {
				formData.value[key] = [
					{
						planDate: '',
						visitUnit: '',
						theme: '',
						mainPerson: '',
						type: ''
					}
				]
			}
			if ((key = 'materialList')) {
				formData.value[key] = [
					{
						recipient: '',
						recorder: '',
						pen: '',
						folder: '',
						brochure: '',
						souvenir: '',
						other: ''
					}
				]
			}
		})
	}
	onMounted(() => {
		query()
	})
</script>
<style>
	.w-e-text-container {
		min-height: 400px !important;
		/* height: 100% !important; */
		/*  !important是重点，因为原div是行内样式设置的高度300px */
	}
	.w-e-text-container .w-e-scroll > div {
		min-height: 400px !important;
	}
</style>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.delIcon {
		margin: 1% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}
</style>
