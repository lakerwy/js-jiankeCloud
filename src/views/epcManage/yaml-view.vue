<template>
	<div>
		<jk-form>
			<tr>
				<jk-form-item label="配置文件路径" required labelWidth="120">
					<el-input v-model="formYaml.configPath"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="输出路径" required> <el-input v-model="formYaml.outYamlPath"></el-input> </jk-form-item>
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

	const formYaml = ref({
		configPath: '',
		outYamlPath: ''
	})

	async function save() {
		let data = { ...formYaml.value }
		data.systemId = props.formServer.id

		const ret = await epcApi.yaml(data)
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
