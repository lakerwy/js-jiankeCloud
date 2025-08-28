<template>
	<div>
		<jk-form>
			<tr>
				<jk-form-item label="服务器IP" required>
					<el-input v-model="formTable.sshHost"></el-input>
				</jk-form-item>
				<jk-form-item label="端口号" required>
					<el-input v-model="formTable.sshPort"></el-input>
				</jk-form-item>
				<jk-form-item label="服务器用户名" required>
					<el-input v-model="formTable.sshUsername"></el-input>
				</jk-form-item>
				<jk-form-item label="服务器密码" required>
					<el-input v-model="formTable.sshPassword"></el-input>
				</jk-form-item>
			</tr>

			<tr>
				<jk-form-item label="数据库容器名称" required>
					<el-input v-model="formTable.dockerMyName"></el-input>
				</jk-form-item>
				<jk-form-item label="数据库名" required>
					<el-input v-model="formTable.databaseName"></el-input>
				</jk-form-item>
				<jk-form-item label="数据库用户名" required>
					<el-input v-model="formTable.databaseUsername"></el-input>
				</jk-form-item>
				<jk-form-item label="数据库密码" required>
					<el-input v-model="formTable.databasePassword"></el-input>
				</jk-form-item>
			</tr>

			<tr>
				<jk-form-item label="数据表存放路径" colspan="7" required>
					<el-input v-model="formTable.dumpFilePath"></el-input>
				</jk-form-item>
			</tr>

			<tr>
				<jk-form-item label="执行命令" colspan="7" required>
					<el-input v-model="formTable.command"></el-input>
				</jk-form-item>
			</tr>
		</jk-form>
	</div>
</template>

<script setup>
	import epcApi from '@/api/epc/epcApi'
	import { Swall } from '@/utils/common'
	import { epcServer, processStatus } from '@/utils/constants'

	const props = defineProps({
		formServer: {
			type: Object,
			default: {}
		}
	})

	const formTable = ref({
		sshHost: '',
		sshPort: '',
		sshUsername: '',
		sshPassword: '',
		dockerMyName: '',
		databaseName: '',
		databaseUsername: '',
		databasePassword: '',
		dumpFilePath: '',
		command: ''
	})

	async function save() {
		let data = { ...formTable.value }
		data.systemId = props.formServer.id

		const ret = await epcApi.table(data)
		if (ret.code == 200) {
			Swall('success', '用户创建中...')
		} else {
			Swall('error', ret.msg)
		}
	}

	defineExpose({
		save
	})
</script>

<style lang="scss" scoped></style>
