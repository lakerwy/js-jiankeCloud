<template>
	<dv-full-screen-container class="bg">
		<div style="margin: 20px 20px 0 20px">
			<div flex="main:justify">
				<dv-decoration-10 class="dv-dec-10" />
				<div flex="main:justify">
					<dv-decoration-8 class="dv-dec-8" :color="['#568aea', '#000000']" />
					<div class="title">
						<div class="title-text">{{ '智慧行政' }}</div>
						<dv-decoration-6 class="dv-dec-6" :reverse="true" :color="['#50e3c2', '#67a1e5']" />
					</div>
					<dv-decoration-8 class="dv-dec-8" :reverse="true" :color="['#568aea', '#000000']" />
				</div>
				<dv-decoration-10 class="dv-dec-10-s" />
			</div>
			<div class="body-box">
				<!-- 第三行数据 -->
				<div class="content-box">
					<div>
						<dv-border-box-12 style="padding: 16px; height: 410px; width: 300px; border-radius: 10px">
						</dv-border-box-12>
					</div>
					<div>
						<dv-border-box-12 style="padding: 16px; height: 410px; width: 300px; border-radius: 10px">
						</dv-border-box-12>
					</div>
					<!-- 中间 -->
					<div></div>
					<!-- 中间 -->
					<div></div>
					<div>
						<dv-border-box-13 style="padding: 16px; height: 410px; width: 300px; border-radius: 10px">
						</dv-border-box-13>
					</div>
				</div>

				<!-- 第四行数据 -->
				<div class="bototm-box">
					<dv-border-box-13 style="padding: 16px; height: 520px; width: 100%; border-radius: 10px"> </dv-border-box-13>
					<dv-border-box-12 style="padding: 16px; height: 520px; width: 100%; border-radius: 10px"> </dv-border-box-12>
				</div>
			</div>
		</div>
	</dv-full-screen-container>
</template>

<script setup></script>

<style lang="scss" scoped>
	@import './assets/index.scss';
</style>
