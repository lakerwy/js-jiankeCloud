<template>
	<div>
		<p style="text-align: end"><el-button type="primary" @click="connect">连接测试</el-button></p>
		<jk-form>
			<tr>
				<jk-form-item label="数据库IP" required>
					<el-input v-model="formEpc.dbIp"></el-input>
				</jk-form-item>
				<jk-form-item label="端口" required>
					<el-input v-model="formEpc.port"></el-input>
				</jk-form-item>
				<jk-form-item label="数据库名" required> <el-input v-model="formEpc.dbName"></el-input> </jk-form-item>
			</tr>

			<tr>
				<jk-form-item label="用户名" required> <el-input v-model="formEpc.username"></el-input> </jk-form-item>
				<jk-form-item label="密码" required>
					<el-input v-model="formEpc.password"></el-input>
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
	const actionType = ref()
	const formEpc = ref({
		projectName: '',
		dbIp: '',
		port: '',
		dbName: '',
		username: '',
		password: ''
	})

	const connect = async () => {
		let data = { ...formEpc.value }
		const ret = await epcApi.connectDataBase(data)
		if (ret.code == 200) {
			Swall('success', '连接成功')
		} else {
			Swall('error', ret.msg)
		}
	}
	const save = async () => {
		let data = { ...formEpc.value }
		data.systemId = props.formServer.id

		if (actionType.value != 'edit') {
			const ret = await epcApi.dataBase(data)
			if (ret.code == 200) {
				Swall('success', '数据库创建中')
			} else {
				Swall('error', ret.msg)
			}
		}
	}

	defineExpose({
		save
	})
</script>

<style lang="scss" scoped></style>
