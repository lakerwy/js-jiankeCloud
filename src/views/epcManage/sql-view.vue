<template>
	<div>
		<jk-form>
			<tr>
				<jk-form-item label="文件名称" required colspan="5" labelWidth="145">
					<el-input placeholder="需要带后缀名" v-model="formTransfer.fileName"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="源文件路径" required colspan="5">
					<el-input v-model="formTransfer.sourceFilePath"></el-input>
				</jk-form-item>
			</tr>

			<tr>
				<jk-form-item label="源服务器用户名" required>
					<el-input v-model="formTransfer.sourceUsername"></el-input>
				</jk-form-item>
				<jk-form-item label="源服务器密码" required labelWidth="145">
					<el-input v-model="formTransfer.sourcePassword"></el-input>
				</jk-form-item>
				<jk-form-item label="源服务器IP" required>
					<el-input v-model="formTransfer.sourceHost"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="目标文件路径" required colspan="5">
					<el-input v-model="formTransfer.targetFilePath"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="目标服务器用户名" required>
					<el-input v-model="formTransfer.targetUsername"></el-input>
				</jk-form-item>
				<jk-form-item label="目标服务器密码" required>
					<el-input v-model="formTransfer.targetPassword"></el-input>
				</jk-form-item>
				<jk-form-item label="目标服务器IP" required>
					<el-input v-model="formTransfer.targetHost"></el-input>
				</jk-form-item>
			</tr>
		</jk-form>
	</div>
</template>

<script setup>
	import serverApi from '@/api/epc/serverApi'
	import { Swall } from '@/utils/common'

	const props = defineProps({
		formServer: {
			type: Object,
			default: {}
		}
	})

	const formTransfer = ref({
		sourceFilePath: '',
		targetFilePath: '',
		fileName: '',
		sourceHost: '',
		sourceUsername: '',
		sourcePassword: '',
		targetHost: '',
		targetUsername: '',
		targetPassword: ''
	})

	async function save() {
		let data = { ...formTransfer.value }
		data.systemId = props.formServer.id

		const ret = await serverApi.transferSqlFile(data)
		if (ret.code == 200) {
			Swall('success', '文件传输中...')
		} else {
			Swall('error', ret.msg)
		}
	}

	defineExpose({
		save
	})
</script>

<style lang="scss" scoped></style>
