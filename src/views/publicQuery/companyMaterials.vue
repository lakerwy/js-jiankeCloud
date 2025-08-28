<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add" v-if="hasPerm('MATERIALS')">新增</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="computedColumns"
			:queryApi="materialsApi.page"
			:queryParms="form"
			hasPage
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="600" @closed="resetInfo">
			<JkFormArea
				width="500"
				:title="`${actionType == 'add' ? '新增' : '编辑'}企业宣传资料`"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
				:showPrint="false"
			>
				<jk-form>
					<tr>
						<jk-form-item label="名称" required>
							<el-input placeholder="" v-model="formData.name"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input rows="2" type="textarea" v-model="formData.memo" />
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="附件" required>
							<XnNewUpload v-model="formData.attach"></XnNewUpload>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="排序" required>
							<el-input-number :controls="false" v-model="formData.indexSort"></el-input-number>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import materialsApi from '@/api/publicQuery/materialsApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import _ from 'lodash'
	import { getFileById as getFilesById } from '@/api/upload'
	import moment from 'moment'
	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref()
	const computedColumns = computed(() => {
		let cols = [
			{
				label: '序号',
				type: 'index',
				width: 60,
				align: 'center',
				notExport: true
			},
			{
				label: '名称',
				prop: 'name',
				width: 600,
				showOverflowTooltip: true
			},
			{
				label: '上传时间',
				prop: 'uploadTime',
				width: 200,
				render: (h, scope) => {
					return moment(scope.row.uploadTime).format('YYYY-MM-DD')
				}
			},
			{
				label: '备注',
				prop: 'memo'
			},
			{
				label: '排序',
				prop: 'indexSort'
			},
			{
				label: '操作',
				prop: 'controls',
				width: 200,
				fixed: 'right',
				notExport: true,
				render: (h, scope) => {
					return (
						<div>
							{hasPerm('MATERIALS') && (
								<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
									编辑
								</ElButton>
							)}
							<ElButton size="small" type="primary" onClick={() => getFile(scope.row.attach)}>
								下载
							</ElButton>
							{hasPerm('MATERIALS') && (
								<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
									删除
								</ElButton>
							)}
						</div>
					)
				}
			}
		]
		if (hasPerm('MATERIALS')) cols = cols.filter((v) => v.prop !== 'indexSort')
		return cols
	})
	function query() {
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.getList(true)
	}
	async function getFile(ids) {
		const ret = await getFilesById({ ids })
		if (ret.code == 200) {
			ret.data.forEach((v) => {
				tool.downloadBlob(v.url, v.name)
			})
		}
	}
	const { del } = useDelete(materialsApi.delete, query)
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	async function add() {
		actionType.value = 'add'
		let ret = await materialsApi.getIndexSort()
		formData.value.indexSort = ret.data
		drawer.value = true
	}
	const cloneForm = ref()
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		cloneForm.value = _.cloneDeep(row)
		actionType.value = type
		drawer.value = true
	}
	const rules = [
		{ label: '名称', prop: 'name' },
		{ label: '附件', prop: 'attach' }
	]
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		if (actionType.value == 'edit' && cloneForm.value.attach !== formDataFmt.attach) formDataFmt.isReUpload = 1
		const ret = actionType.value == 'edit' ? await materialsApi.edit(formDataFmt) : await materialsApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
