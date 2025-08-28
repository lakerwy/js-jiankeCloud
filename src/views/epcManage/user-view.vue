<template>
	<div>
		<p style="text-align: end">
			<el-button type="primary" class="muban-button" @click="downloadImportUserTemplate">模板下载</el-button>
		</p>
		<jk-form>
			<tr>
				<jk-form-item label="数据库IP" required>
					<el-input v-model="formUser.dbIp"></el-input>
				</jk-form-item>
				<jk-form-item label="端口" required>
					<el-input v-model="formUser.port"></el-input>
				</jk-form-item>
				<jk-form-item label="数据库名" required> <el-input v-model="formUser.dbName"></el-input> </jk-form-item>
			</tr>

			<tr>
				<jk-form-item label="用户名" required> <el-input v-model="formUser.username"></el-input> </jk-form-item>
				<jk-form-item label="密码" required colspan="3">
					<el-input v-model="formUser.password"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="导入数据" colspan="5">
					<XnNewUpload  v-model="formUser.file"></XnNewUpload >
				</jk-form-item>
			</tr>
		</jk-form>
	</div>
</template>

<script setup>
	import epcApi from '@/api/epc/epcApi'
	import templateApi from '@/api/epc/templateApi'
	import userApi from '@/api/sys/userApi'

	import { Swall } from '@/utils/common'
	import downloadUtil from '@/utils/downloadUtil'
	const props = defineProps({
		formServer: {
			type: Object,
			default: {}
		}
	})

	const formUser = ref({
		mobanId: '',
		file: '',
		ip: '',
		port: '',
		username: '',
		password: '',
		dbName: ''
	})

	async function save() {
		let data = { ...formUser.value }
		data.systemId = props.formServer.id

		const ret = await epcApi.importUser(data)
		if (ret.code == 200) {
			Swall('success', '用户创建中...')
		} else {
			Swall('error', ret.msg)
		}
	}

	// 下载用户导入模板
	const downloadImportUserTemplate = async () => {
		templateApi.downloadImportUserTemplate().then((res) => {
			downloadUtil.resultDownload(res)
		})
	}

	defineExpose({
		save
	})
</script>

<style lang="scss" scoped></style>
