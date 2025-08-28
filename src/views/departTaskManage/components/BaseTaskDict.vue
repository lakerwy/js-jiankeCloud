<template>
	<div>
		<el-form :model="form" inline size="default">
			<el-form-item>
				<el-button type="primary" @click="add()">新增</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border>
			<el-table-column type="index" label="序号" width="60"> </el-table-column>
			<el-table-column prop="dictName" :label="props.type == deptActionType.ADD ? '加分类型' : '减分类型'">
			</el-table-column>
			<el-table-column prop="dictScore" label="分值"> </el-table-column>
			<el-table-column prop="dictDescription" label="描述"> </el-table-column>
			<el-table-column label="操作">
				<template #default="scope">
					<el-button size="" type="primary" @click="toEdit(scope.row)" class="op_button_css">编辑</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-drawer title="添加字典" v-model="isShow" size="20%">
			<el-form :model="dictInfo" label-width="80px" size="default">
				<el-form-item :label="props.type == deptActionType.ADD ? '加分类型' : '减分类型'">
					<el-input v-model="dictInfo.dictName"></el-input>
				</el-form-item>
				<el-form-item label="分值">
					<el-input-number v-model="dictInfo.dictScore"></el-input-number>
				</el-form-item>
				<el-form-item label="描述">
					<el-input type="textarea" rows="4" v-model="dictInfo.dictDescription"></el-input>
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
	import deptDictApi from '@/api/info/deptDictApi'
	import { deptActionType } from '@/utils/deptTaskConstants'
	const props = defineProps({
		type: {
			type: String,
			default: '1'
		}
	})
	const form = reactive({})
	const dictInfo = ref({
		dictType: props.type
	})
	const isShow = ref(false)
	const isEdit = ref(false)
	const tableList = ref([])
	async function saveDict() {
		const ret = isEdit.value ? await deptDictApi.edit(dictInfo.value) : await deptDictApi.add(dictInfo.value)
		if (ret.code !== 200) {
			Swall('error', '请求失败')
			ElMessage.warning()
			return
		}
		Swall('success', '保存成功')
		dictInfo.value = {
			dictType: props.type
		}
		isShow.value = false
		isEdit.value = false
		getAllDicts()
	}
	function toEdit(row) {
		isEdit.value = true
		dictInfo.value = { ...row }
		isShow.value = true
	}

	async function getAllDicts() {
		const ret = await deptDictApi.page({ dictType: props.type })
		if (ret.code !== 200) {
			Swall('error', '请求失败')
			return
		}
		tableList.value = ret.data.records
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
