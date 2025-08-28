<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default">
			<el-form-item>
				<el-button type="primary" @click="add()">新增</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border>
			<el-table-column type="index" label="序号"> </el-table-column>
			<el-table-column prop="type" label="拒绝类型" :formatter="typeFmt"> </el-table-column>
			<el-table-column prop="value" label="拒绝原因"> </el-table-column>
			<el-table-column prop="" label="操作">
				<template #default="scope">
					<el-button size="" type="primary" @click="toEdit(scope.row)" class="op_button_css">编辑</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-drawer title="添加字典" v-model="isShow" size="20%">
			<el-form :model="dictInfo" label-width="80px" size="default" style="padding: 20px">
				<el-form-item label="拒绝类型">
					<el-select v-model="dictInfo.type" placeholder="" filterable disabled>
						<el-option v-for="item in refuseOptions" :key="item.value" :label="item.label" :value="item.value">
						</el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="拒绝原因">
					<el-input v-model="dictInfo.value" style="width: 80%"></el-input>
				</el-form-item>
				<el-form-item style="float: right">
					<el-button type="primary" @click="saveDict">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>
	</div>
</template>

<script setup>
	import { Swall } from '@/utils/common'
	import { refuseFmt } from '../../../utils/hrConstants'
	import { InsertDict, GetDictByType, UpdateDict } from '@/api/jianli'

	const props = defineProps({
		type: {
			type: String,
			default: '0'
		}
	})
	const form = reactive({})
	const dictInfo = ref({
		type: props.type,
		value: ''
	})
	const refuseOptions = ref([
		{
			value: '1',
			label: '初筛不通过'
		},
		{
			value: '2',
			label: '面试不通过'
		},
		{
			value: '3',
			label: 'Offer拒收'
		}
	])
	const isShow = ref(false)
	const isEdit = ref(false)
	const tableList = ref([])
	async function saveDict() {
		const ret = isEdit.value ? await UpdateDict(dictInfo.value) : await InsertDict(dictInfo.value)
		if (ret.code !== 200) {
			Swall('error', '请求失败')
			ElMessage.warning()
			return
		}
		Swall('success', '保存成功')
		isShow.value = false
		isEdit.value = false
		dictInfo.value.value = ''
		getAllDicts()
	}
	function toEdit(row) {
		isEdit.value = true
		dictInfo.value = { ...row }
		isShow.value = true
	}

	function typeFmt(row, column, cellValue, index) {
		return refuseFmt[cellValue]
	}
	async function getAllDicts() {
		const ret = await GetDictByType({ type: props.type })
		if (ret.code !== 200) {
			Swall('error', '请求失败')
			return
		}
		tableList.value = ret.data
	}

	function add() {
		isShow.value = true
	}
	defineExpose({
		getAllDicts
	})
	getAllDicts()
</script>

<style lang="scss" scoped></style>
