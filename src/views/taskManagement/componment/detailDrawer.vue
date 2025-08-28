<template>
	<div>
		<el-drawer :title="'任务详情'" show-close v-model="drawerVisable">
			<div class="detail">
				<el-form ref="form" label-width="100px">
					<el-form-item label="任务名称">
						<el-input placeholder="请填写任务名称" v-model="detail.taskName"></el-input>
					</el-form-item>
					<el-form-item label="	任务备注">
						<el-input placeholder="请填写任务备注" type="textarea" rows="4" v-model="detail.taskRemark"></el-input>
					</el-form-item>
					<el-form-item label="任务开始时间">
						<el-date-picker
							type="datetime"
							v-model="detail.taskStartTime"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</el-form-item>
					<el-form-item label="任务结束时间">
						<el-date-picker
							type="datetime"
							v-model="detail.taskEndTime"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</el-form-item>
				</el-form>
				<el-card>
					<div class="formDetail">
						<div class="item">
							<el-card shadow="hover">
								<div class="narrate">任务执行者 :</div>

								<el-select v-model="detail.belonger" placeholder="">
									<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item.id"></el-option>
								</el-select>
							</el-card>
						</div>
						<div class="item">
							<el-card shadow="hover">
								<div class="narrate">任务状态 :</div>

								<el-select v-model="detail.taskStatus" placeholder="">
									<el-option
										v-for="item in taskStatusOptions"
										:key="item.value"
										:label="item.name"
										:value="item.value"
									></el-option>
								</el-select>
							</el-card>
						</div>
						<div class="item">
							<el-card shadow="hover">
								<div class="narrate">任务优先级 :</div>
								<el-tag
									@click="clickFn"
									:type="
										detail.taskPriority == 0 || detail.taskPriority == 1
											? 'success'
											: detail.taskPriority || detail.taskPriority == 3
												? 'warning'
												: 'danger'
									"
									>{{ taskPriorityMap[detail.taskPriority] }}</el-tag
								>
								<el-select v-model="detail.taskPriority" placeholder="" ref="taskPriorityRef">
									<template> </template>

									<el-option
										v-for="item in taskPriorityOptions"
										:key="item.value"
										:label="item.name"
										:value="item.value"
									>
										<el-tag
											:type="
												item.value == 0 || item.value == 1
													? 'success'
													: item.value == 2 || item.value == 3
														? 'warning'
														: 'danger'
											"
											>{{ taskPriorityMap[item.value] }}</el-tag
										>
									</el-option>
								</el-select>
							</el-card>
						</div>
						<div class="item">
							<el-card shadow="hover"> </el-card>
						</div>
					</div>
				</el-card>
			</div>
			<div class="comment">
				<el-tabs v-model="activeName.detailTabName">
					<el-tab-pane label="全部" name="全部"></el-tab-pane>
					<el-tab-pane label="评论" name="评论">
						<el-timeline>
							<template v-for="(item, index) in detail.bizTaskCommentList">
								<el-timeline-item :timestamp="item.createTime" placement="top">
									<el-card>
										<template #header>
											<div class="card-header">
												{{ item.infoStatus }}
											</div>
										</template>
										<!-- <template v-for="(item,index) in item."> </template> -->
										<div class="card-header">{{ item.infoComment }}</div>
									</el-card>
								</el-timeline-item>
							</template>
						</el-timeline>
					</el-tab-pane>
					<el-tab-pane label="附件" name="附件">
						<template v-for="(item, index) in detail.bizTaskFileList"> </template>
					</el-tab-pane>
				</el-tabs>
			</div>
		</el-drawer>
	</div>
</template>
<script setup>
	const props = defineProps({
		detail: {
			type: Object,
			default: () => {
				return {}
			}
		},
		activeName: {
			type: Object,
			default: () => {
				return {
					tableActiveName: 'all',
					detailTabName: '全部'
				}
			}
		},
		allUserList: {
			type: Array,
			default: []
		},
		taskStatusOptions: {
			type: Array,
			default: () => {
				return []
			}
		},
		taskPriorityMap: {
			type: Object,
			default: () => {
				return {}
			}
		},
		taskPriorityOptions: {
			type: Array,
			default: () => {
				return []
			}
		}
	})
	const detail = computed(() => {
		return props.detail
	})
	const activeName = computed(() => {
		return props.activeName
	})
	const allUserList = computed(() => {
		return props.allUserList
	})
	const taskStatusOptions = computed(() => {
		return props.taskStatusOptions
	})
	const drawerVisable = ref(false)
	function clickFn() {}

	defineExpose({
		openDrawer(isOpen) {
			if (isOpen) {
				drawerVisable.value = isOpen
			} else {
				drawerVisable.value = !drawerVisable.value
			}
		}
	})
</script>
<style lang="scss" scoped>
	.formDetail {
		display: flex;
		flex-wrap: wrap;
		.item {
			width: 45%;
			margin: 10px 5px 0 5px;
			.narrate {
				font-size: 12px;
				color: #87888a;
			}
		}
	}
</style>
