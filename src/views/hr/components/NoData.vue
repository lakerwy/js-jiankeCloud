<template>
	<div class="no_data" flex="dir:top main:center cross:center">
		<div class="bg" />
		<div class="text">暂无数据</div>
	</div>
</template>

<script lang="ts" setup></script>
<style lang="scss" scoped>
	.no_data {
		width: 100%;
		padding-top: 50px;
		.bg {
			width: 362px;
			height: 258px;
			background-size: 100% 100%;
			background-image: url('../../../assets/no_data.png');
		}
		.text {
			padding-top: 23px;
			padding-bottom: 57px;
			text-align: center;
			font-size: 26px;
			font-family:
				PingFangSC-Regular,
				PingFang SC;
			font-weight: 400;
			color: #757e93;
			line-height: 37px;
		}
	}
</style>
