<template>
	<div ref="ganttRef" class="gantt-content"></div>
</template>

<script setup name="GanttTask">
	import gantt from 'dhtmlx-gantt'
	import 'dhtmlx-gantt/codebase/dhtmlxgantt.css'
	import moment from 'moment'

	const props = defineProps({
		taskData: {
			type: Array,
			default: () => [
				{ id: 11, text: '任务1', start_date: '02-01-2025', end_date: '15-04-2025', progress: 1 }, //甘特图里需要把日期转成DD-MM-YYYY这种格式的
				{ id: 12, text: '任务2', start_date: '01-02-2025', end_date: '28-02-2025', progress: 0.6 }
			]
		}
	})
	watch(
		() => props.taskData,
		(newVal, oldVal) => {
			nextTick(() => {
				gantt.clearAll()
				if (newVal && newVal.length > 0) {
					// 初始化甘特图的新数据
					const tasks = {
						data: newVal
					}
					initGantt(tasks)
				} else {
					// 显示空状态提示
					initGantt({ data: [{}] })
					nextTick(() => {
						const taskArea = gantt.$task_data
						if (taskArea) {
							taskArea.innerHTML = `<div style="text-align: center; padding: 10px; color: #999; font-size: 14px; background: #fff">
									暂无数据</div>`
						}
					})
				}
			})
		},
		{ immediate: true, deep: true }
	)

	const ganttRef = ref()
	function initGantt(tasks) {
		gantt.config.fit_tasks = true
		gantt.config.drag_project = true
		gantt.config.scale_height = 60
		gantt.config.row_height = 40
		gantt.config.bar_height = 20
		gantt.i18n.setLocale('cn')
		gantt.config.autosize = true
		gantt.config.readonly = true
		gantt.config.show_grid = true
		gantt.plugins({ tooltip: true })
		// 设置时间范围
		gantt.config.start_date = new Date(2025, 0, 1)
		gantt.config.end_date = new Date(2025, 11, 31)
		gantt.templates.tooltip_text = (start, end, task) => `        <div>
          <div>任务：${task.text}</div>
          <div>开始时间：${moment(task.start_date).format('YYYY-MM-DD')}</div>
          <div>结束时间：${moment(task.end_date).format('YYYY-MM-DD')}</div>
          <div>进度：${task.progress * 100}%</div>
        </div>`
		gantt.config.scales = [
			{ unit: 'year', step: 1, format: '%Y年' },
			{ unit: 'month', step: 1, format: '%F' }
		]
		gantt.config.columns = [
			// { name: 'text', label: '任务内容', width: '120', align: 'center' }
		]
		gantt.init(ganttRef.value)
		gantt.parse(tasks)
	}
</script>

<style lang="scss">
	.gantt_task {
		background: #79bbff;
	}
	.gantt_task_line {
		background: #379efd;
	}
	.gantt_task_progress {
		background: #19d593;
	}
	.gantt_grid_data .gantt_row.gantt_selected {
		background: #f0f3f9;
	}
</style>
