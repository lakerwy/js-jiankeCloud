<template>
	<div class="hangyeContainer app-container style-fmt">
		<el-form ref="formHangye" inline size="default">
			<el-form-item>
				<el-button type="primary" @click="clickAdd">新增</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="hangyeTable" border class="hangyeTable">
			<el-table-column type="index" label="序号"></el-table-column>
			<el-table-column label="字典类型">细分行业</el-table-column>
			<el-table-column prop="value" label="行业名称"> </el-table-column>
			<el-table-column prop="" label="操作">
				<template #default="scope">
					<el-button size="small" type="primary" @click="clickEdit(scope.row)" class="op_button_css">编辑</el-button>
				</template>
			</el-table-column>
		</el-table>

		<el-dialog :title="dialogTitle" v-model="visibleDialog" width="30%">
			<el-form label-width="80px" size="default">
				<el-form-item label="行业名称">
					<el-input v-model="dictInfo.value" style="width: 80%"></el-input>
				</el-form-item>
			</el-form>
			<span class="dialog-footer">
				<el-button type="primary" @click="clickSave">保存</el-button>
			</span>
		</el-dialog>
	</div>
</template>

<script setup>
	import { Swall } from '@/utils/common'
	import { InsertDict, UpdateDict, GetDictByType } from '@/api/jianli'

	const dialogTitle = ref('添加行业')
	const dictInfo = ref({
		id: 0,
		type: '4',
		value: ''
	})
	const visibleDialog = ref(false)
	const editStatus = ref(false)
	const hangyeTable = ref([])

	async function getHangyeDict() {
		const ret = await GetDictByType({ type: 4 })
		if (ret.code === 200 && ret.status === true) {
			hangyeTable.value = ret.data
		}
	}

	// 新增
	function clickAdd() {
		// 数据初始化
		dictInfo.value.value = ''
		dictInfo.value.id = 0

		visibleDialog.value = true
		dialogTitle.value = '添加行业'
		editStatus.value = false
	}

	// 编辑
	function clickEdit(row) {
		visibleDialog.value = true
		dialogTitle.value = '编辑行业名称'
		editStatus.value = true

		dictInfo.value.id = row.id
		dictInfo.value.value = row.value
	}

	// 保存
	async function clickSave() {
		console.log('save', dictInfo.value, dictInfo.value.value.trim() == '')
		if (dictInfo.value.value.trim() == '') {
			Swall('error', '请填写名称')
			return
		} else {
			const ret = editStatus.value ? await UpdateDict(dictInfo.value) : await InsertDict(dictInfo.value)
			if (ret.code === 200 && ret.status === true) {
				Swall('success', '操作成功')
				visibleDialog.value = false
				editStatus.value = false

				getHangyeDict()
			} else {
				Swall('error', '操作失败')
			}
		}
	}

	// 列表
	getHangyeDict()
</script>

<style lang="scss">
	.hangyeContainer {
		.hangyeTable {
			width: 96%;
		}
	}
</style>
