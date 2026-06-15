(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();
  var warn = style.getPropertyValue('--warn').trim();
  var danger = style.getPropertyValue('--danger').trim();

  function initChart(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    return echarts.init(el, null, { renderer: 'svg' });
  }

  var costBreakdown = initChart('chart-cost-breakdown');
  if (costBreakdown) {
    costBreakdown.setOption({
      animation: false,
      color: [accent, accent2, warn, danger, muted],
      tooltip: { trigger: 'item', appendToBody: true },
      legend: { bottom: 0, textStyle: { color: muted } },
      series: [{
        name: '成本构成',
        type: 'pie',
        radius: ['42%', '68%'],
        center: ['50%', '44%'],
        label: {
          color: ink,
          formatter: '{b}\n{d}%'
        },
        labelLine: { lineStyle: { color: rule } },
        data: [
          { value: 58, name: '原材料' },
          { value: 14, name: '人工' },
          { value: 10, name: '能耗' },
          { value: 7, name: '品控' },
          { value: 11, name: '设备资产' }
        ]
      }]
    });
    window.addEventListener('resize', function() { costBreakdown.resize(); });
  }

  var costVariance = initChart('chart-cost-variance');
  if (costVariance) {
    costVariance.setOption({
      animation: false,
      color: [accent, danger, warn, accent2],
      tooltip: { trigger: 'axis', appendToBody: true },
      grid: { left: 52, right: 24, top: 30, bottom: 46 },
      xAxis: {
        type: 'category',
        data: ['标准成本', '材料单价', '损耗率', '人工效率', '单位能耗', '实际成本'],
        axisLabel: { color: muted },
        axisLine: { lineStyle: { color: rule } },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        name: '元/件',
        nameTextStyle: { color: muted },
        axisLabel: { color: muted },
        splitLine: { lineStyle: { color: rule } }
      },
      series: [{
        name: '成本变化',
        type: 'bar',
        barWidth: 28,
        itemStyle: {
          borderRadius: [8, 8, 0, 0],
          color: function(params) {
            if (params.dataIndex === 0 || params.dataIndex === 5) return accent;
            if (params.dataIndex === 1 || params.dataIndex === 2) return danger;
            return warn;
          }
        },
        data: [118.0, 4.2, 3.1, 1.8, 1.5, 128.6],
        label: {
          show: true,
          position: 'top',
          color: ink,
          formatter: function(p) {
            return p.dataIndex === 0 || p.dataIndex === 5 ? p.value : '+' + p.value;
          }
        }
      }]
    });
    window.addEventListener('resize', function() { costVariance.resize(); });
  }

  var inventoryRisk = initChart('chart-inventory-risk');
  if (inventoryRisk) {
    inventoryRisk.setOption({
      animation: false,
      color: [accent, accent2, warn],
      tooltip: { trigger: 'axis', appendToBody: true },
      legend: { top: 0, textStyle: { color: muted } },
      grid: { left: 54, right: 24, top: 52, bottom: 42 },
      xAxis: {
        type: 'category',
        data: ['A 原料', 'B 原料', 'C 原料'],
        axisLabel: { color: muted },
        axisLine: { lineStyle: { color: rule } },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        name: 'kg',
        nameTextStyle: { color: muted },
        axisLabel: { color: muted },
        splitLine: { lineStyle: { color: rule } }
      },
      series: [
        {
          name: '当前库存',
          type: 'bar',
          barWidth: 22,
          data: [20000, 1200, 7500],
          itemStyle: { borderRadius: [7, 7, 0, 0] }
        },
        {
          name: '安全库存',
          type: 'bar',
          barWidth: 22,
          data: [8000, 5000, 6000],
          itemStyle: { borderRadius: [7, 7, 0, 0] }
        },
        {
          name: '未来 7 天需求',
          type: 'line',
          smooth: true,
          symbolSize: 8,
          data: [3000, 6800, 6500],
          lineStyle: { width: 3 }
        }
      ]
    });
    window.addEventListener('resize', function() { inventoryRisk.resize(); });
  }
})();
