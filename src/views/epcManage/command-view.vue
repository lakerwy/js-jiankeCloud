<template>
	<div>
		<jk-form>
			<tr>
				<jk-form-item label="服务器IP" required> <el-input v-model="formCommand.sshHost"></el-input> </jk-form-item>
				<jk-form-item label="端口号" required> <el-input v-model="formCommand.sshPort"></el-input> </jk-form-item>
				<jk-form-item label="服务器用户名" required labelWidth="115">
					<el-input v-model="formCommand.sshUsername"></el-input>
				</jk-form-item>
				<jk-form-item label="服务器密码" required>
					<el-input v-model="formCommand.sshPassword"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="执行命令" required colspan="7">
					<el-input v-model="formCommand.command"></el-input>
				</jk-form-item>
			</tr>
		</jk-form>
	</div>
</template>

<script setup>
	import epcApi from '@/api/epc/epcApi'
	import { Swall } from '@/utils/common'

	const props = defineProps({
		formServer: {
			type: Object,
			default: {}
		}
	})

	const formCommand = ref({
		sshHost: '',
		sshPort: '',
		sshUsername: '',
		sshPassword: '',
		command: ''
	})

	async function save() {
		let data = { ...formYaml.value }
		data.systemId = props.formServer.id

		const ret = await epcApi.commandSh(data)
		if (ret.code == 200) {
			Swall('success', '命令执行中...')
		} else {
			Swall('error', ret.msg)
		}
	}

	defineExpose({
		save
	})
</script>

<style lang="scss" scoped></style>
