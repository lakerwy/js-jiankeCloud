<template>
	<div>
		<jk-form>
			<tr>
				<jk-form-item label="数据库IP" required :labelWidth="'160'">
					<el-input v-model="formData.dbIp"></el-input>
				</jk-form-item>
				<jk-form-item label="数据库端口" required>
					<el-input v-model="formData.port"></el-input>
				</jk-form-item>
			</tr>

			<tr>
				<jk-form-item label="数据库用户名" required>
					<el-input v-model="formData.userName"></el-input>
				</jk-form-item>
				<jk-form-item label="数据库密码" required>
					<el-input v-model="formData.password"></el-input>
				</jk-form-item>
			</tr>

			<tr>
				<jk-form-item label="服务器IP" required>
					<el-input v-model="formData.targetHost"></el-input>
				</jk-form-item>
				<jk-form-item label="容器端口" required>
					<el-input v-model="formData.dockerPort"></el-input>
				</jk-form-item>
			</tr>

			<tr>
				<jk-form-item label="服务器用户名" required>
					<el-input v-model="formData.targetUserName"></el-input>
				</jk-form-item>
				<jk-form-item label="服务器密码" required>
					<el-input v-model="formData.targetPassword"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="域名" colspan="4">
					<el-input v-model="formData.systemDomain"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="文件地址" colspan="4">
					<el-input v-model="formData.targetRemoteFolderPath"></el-input>
				</jk-form-item>
			</tr>
		</jk-form>

		<p style="text-align: left"><el-button type="primary" @click="connect">测试链接</el-button></p>
		<p style="text-align: left"><el-button type="primary" @click="initSystem">初始化系统</el-button></p>
	</div>
</template>

<script setup>
	import epcApi from '@/api/epc/epcApi'
	import systemApi from '@/api/epc/systemApi'
	import { Swall } from '@/utils/common'

	const props = defineProps({
		formServer: {
			type: Object,
			default: {}
		}
	})

	const resetInfo = inject('resetInfo')
	// 系统部署

	async function connect() {
		let data = { ...formData.value }
		const ret = await epcApi.connectDataBase(data)
		if (ret.code == 200) {
			Swall('success', '链接成功')
		} else {
			Swall('error', ret.msg)
		}
	}

	async function initSystem() {
		let data = {
			id: props.formServer.id
		}
		const ret = await systemApi.initSystem(data)
		if (ret.code == 200) {
			Swall('success', '初始化系统中...')
		} else {
			Swall('error', ret.msg)
		}
	}
	const formData = ref({})
	watch(
		() => props.formServer,
		(newVal, oldVal) => {
			let value = { ...newVal }
			if (value.systemConfExec) {
				let dataBaseJson = JSON.parse(value.systemConfExec.dataBaseJson)
				let systemServerJson = JSON.parse(value.systemConfExec.systemServerJson)
				formData.value = { ...dataBaseJson, ...systemServerJson }
				formData.value.systemId = value.id
			}
		},
		{ deep: true, immediate: true }
	)

	onBeforeMount(() => {
		nextTick(() => {})
	})
	defineExpose({
		formData
	})
</script>

<style lang="scss" scoped></style>
