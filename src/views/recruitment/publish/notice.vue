<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="" size="default">
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="至"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item label="" size="default">
				<el-input v-model="form.title" clearable placeholder="请输入标题"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<!--				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>-->
			</el-form-item>
		</el-form>
		<JKTable
			class="mt-1"
			ref="tableRef"
			:columns="Columuns"
			:loadData="loadData"
			:jkConfig="{ isPageable: true, isToExcel: false }"
		>
			<template #controls="scope">
				<el-button size="small" type="primary" @click="toEdit(scope.row, 'edit')" class="op_button_css">编辑</el-button>
				<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
			</template>
		</JKTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="编辑通知公告" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>通知公告内容</h4>
				<jk-form>
					<tr>
						<jk-form-item label="标题" required>
							<el-input placeholder="" v-model="formData.title"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="正文内容" required>
							<JKEditor v-model="formData.content" :disabled="actionType == 'see'" width="885" />
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import noticeApi from '@/api/recruitment/noticeApi'
	import moment from 'moment'
	import { useDelete } from '@/utils/hooks/useDelete'

	/*------检索部分-------*/
	const form = reactive({
		title: '',
		timeRange: []
	})
	const Columuns = ref([
		{
			type: 'index',
			width: '60',
			label: '序号'
		},
		{
			label: '标题',
			prop: 'title'
		},
		{
			label: '发布时间',
			prop: 'publishTime'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200
		}
	])
	function timeFmt(time, isEnd) {
		if (!time) return undefined // 提前返回undefined
		if (isEnd) return moment(time).format('YYYY-MM-DD') + ' 23:59:59'
		return moment(time).format('YYYY-MM-DD HH:mm:ss')
	}
	function loadData(parameter) {
		let formFmt = {
			...form,
			startPublishTime: timeFmt(form.timeRange[0]),
			endPublishTime: timeFmt(form.timeRange[1], true)
		}
		delete formFmt.timeRange
		return noticeApi.page(Object.assign(parameter, formFmt)).then((ret) => {
			let res = ret.data
			return res
		})
	}
	const tableRef = ref()
	function query() {
		tableRef.value.refresh()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.refresh(true)
	}
	const { del } = useDelete(noticeApi.delete, query)
	// -----------------------抽屉部分--------------------------
	const isDisabled = ref(false)
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = ''
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	const save = async () => {
		let formDataFmt = { ...formData.value }
		let rules = ['title', 'content']
		tool.checkRequired(rules, formDataFmt)
		const ret = actionType.value == 'edit' ? await noticeApi.edit(formDataFmt) : await noticeApi.add(formDataFmt)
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
	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
