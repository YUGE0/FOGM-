import Chart from "react-apexcharts";

const SparklineChart = ({ data = [], color = "#00FF00" }) => {
  const normalizedData = Array.isArray(data)
    ? data
        .map((point) => {
          const x = Number(point?.x);
          const y = Number(point?.y);

          if (!Number.isFinite(x) || !Number.isFinite(y)) {
            return null;
          }

          return { x, y };
        })
        .filter(Boolean)
        .sort((left, right) => left.x - right.x)
    : [];

  if (normalizedData.length === 0) {
    return null;
  }

  const options = {
    chart: {
      type: "area",
      sparkline: {
        enabled: true,
      },
      animations: {
        enabled: false,
      },
      toolbar: {
        show: false,
      },
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    markers: {
      size: 0,
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        shadeIntensity: 0.5,
        opacityFrom: 0.4,
        opacityTo: 0,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: color,
            opacity: 0.4,
          },
          {
            offset: 100,
            color: color,
            opacity: 0,
          },
        ],
      },
    },

    tooltip: {
      enabled: true,
      theme: "dark",
      custom: ({ series, seriesIndex, dataPointIndex, w }) => {
        const timestamp = w?.globals?.seriesX?.[seriesIndex]?.[dataPointIndex];
        const value = series?.[seriesIndex]?.[dataPointIndex];

        if (!Number.isFinite(timestamp) || !Number.isFinite(value)) {
          return "";
        }

        const time = new Date(timestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        return `
          <div style="padding:6px 10px; font-size:13px">
            <div style="margin-bottom:4px;"><strong>${time}</strong></div>
            <div style="color:${color}; font-weight:bold;">$${value.toFixed(
              2,
            )}</div>
          </div>
        `;
      },
    },
    xaxis: {
      type: "datetime",
      crosshairs: {
        show: true,
        stroke: {
          width: 1,
          dashArray: 3,
        },
      },
    },
    colors: [color],
  };

  const series = [
    {
      data: normalizedData,
    },
  ];

  return (
    <Chart
      options={options}
      series={series}
      type="area"
      height={250}
      width={"100%"}
    />
  );
};

export default SparklineChart;
