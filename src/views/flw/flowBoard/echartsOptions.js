export default {
	recordOption: {
		tooltip: {
			trigger: 'axis'
		},
		grid: {
			left: '3%',
			right: '4%',
			bottom: '3%',
			containLabel: true
		},
		legend: {
			show: true
		},
		xAxis: {
			type: 'category',
			boundaryGap: false,
			data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
		},
		yAxis: {
			type: 'value'
		},
		dataZoom: [
			{
				type: 'inside',
				start: 0,
				end: 100,
				xAxisIndex: [0]
			}
		],
		series: [
			{
				name: '审批单量',
				type: 'line',
				data: [120, 132, 101, 134, 90, 230, 210]
			},
			{
				name: '流程平均耗时',
				type: 'line',
				data: [220, 182, 191, 234, 290, 330, 310]
			}
		]
	}
}
