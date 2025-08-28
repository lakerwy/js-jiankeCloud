<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData" :jkConfig="{ isToExcel: false }">
			<template #sysSimpleUsersNames="scope">
				<el-select
					v-if="scope.row.sysSimpleUsersNames && scope.row.sysSimpleUsersNames.length > 0"
					v-model="scope.row.sysSimpleUsersNames"
					placeholder=""
					clearable
					multiple
					disabled
					collapse-tags
					collapse-tags-tooltip
					:max-collapse-tags="5"
				>
				</el-select>
			</template>

			<el-table-column label="权限列表">
				<template #default="scope">
					<el-select
						v-if="scope.row.sysMenusNames && scope.row.sysMenusNames.length > 0"
						v-model="scope.row.sysMenusNames"
						placeholder=""
						clearable
						multiple
						disabled
						collapse-tags
						collapse-tags-tooltip
						:max-collapse-tags="5"
					>
					</el-select>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="90" fixed="right">
				<template #default="scope">
					<el-button link type="primary" @click="GrantResourceForm.onOpen(scope.row, 'see')">详情</el-button>
				</template>
			</el-table-column>
		</JKTable>
	</div>
	<grantResourceForm ref="GrantResourceForm" @successful="table.refresh(true)" />
</template>

<script setup>
	import roleRightApi from '@/api/info/roleRightApi'
	import grantResourceForm from '@/views/sys/role/grantResourceForm.vue'
	const form = reactive({
		searchKey: ''
	})
	const GrantResourceForm = ref()
	const tableRef = ref()

	const Columuns = ref([
		{
			label: '角色名称',
			prop: 'name',
			width: 150
		},
		{
			label: '管理员列表',
			prop: 'sysSimpleUsersNames'
		}
	])
	// -----------------------检索部分结束--------------------------

	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.refresh()
	}
	async function loadData(parameter) {
		const ret = await roleRightApi.roleRightPage(
			Object.assign(parameter, {
				...form
			})
		)
		if (ret.code == 200) {
			ret.data.records.map(
				(item) => (
					(item.sysSimpleUsersNames = item.sysSimpleUsers?.map((user) => user.name) || []),
					(item.sysMenusNames = item.sysMenus?.map((user) => user.title) || [])
				)
			)

			return ret.data
		}
	}

	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	:deep(.el-select) {
		width: 100% !important;
	}
</style>
