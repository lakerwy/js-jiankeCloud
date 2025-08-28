<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="油卡信息" name="1"><OilCard ref="OilCard"></OilCard></el-tab-pane>
			<el-tab-pane label="充值记录" name="2"><Recharge ref="Recharge"></Recharge></el-tab-pane>
			<el-tab-pane label="加油记录" name="3"><AddOilRecord ref="AddOilRecord"></AddOilRecord></el-tab-pane>
		</el-tabs>
	</div>
</template>

<script>
	import OilCard from './carComponents/OilCard.vue'
	import Recharge from './carComponents/Recharge.vue'
	import AddOilRecord from './carComponents/AddOilRecord.vue'
	export default {
		components: {
			OilCard,
			Recharge,
			AddOilRecord
		},
		data() {
			return {
				activeName: '1'
			}
		},
		methods: {
			handleClick(tab, event) {
				this.$refs.Recharge.getRechargeList()
				this.$refs.AddOilRecord.getFuelRegisterPageList()
			}
		}
	}
</script>

<style></style>
