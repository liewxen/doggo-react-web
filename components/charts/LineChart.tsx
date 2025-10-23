interface TemperatureData {
  time: string;
  sensor1: number;
  sensor2: number;
  sensor3: number;
}

interface LineChartProps {
  data: TemperatureData[];
  title?: string;
}

export default function LineChart({ data, title = "Temperature Sensors" }: LineChartProps) {
  const maxValue = Math.max(...data.flatMap(d => [d.sensor1, d.sensor2, d.sensor3]));
  const minValue = Math.min(...data.flatMap(d => [d.sensor1, d.sensor2, d.sensor3]));
  const range = maxValue - minValue;

  const getY = (value: number) => {
    return 100 - ((value - minValue) / range) * 80 + 10;
  };

  return (
    <div className="bg-card text-card-foreground p-6 rounded-xl shadow-lg border">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div className="relative">
        <svg viewBox="0 0 400 200" className="w-full h-48">
          {[0, 1, 2, 3, 4].map(i => (
            <line
              key={i}
              x1="0"
              y1={40 + i * 30}
              x2="400"
              y2={40 + i * 30}
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-muted-foreground/30"
            />
          ))}

          <polyline
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
            points={data.map((d, i) => `${i * 80 + 40},${getY(d.sensor1)}`).join(' ')}
          />
          <polyline
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            points={data.map((d, i) => `${i * 80 + 40},${getY(d.sensor2)}`).join(' ')}
          />
          <polyline
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="3"
            points={data.map((d, i) => `${i * 80 + 40},${getY(d.sensor3)}`).join(' ')}
          />

          {data.map((d, i) => (
            <g key={i}>
              <circle cx={i * 80 + 40} cy={getY(d.sensor1)} r="4" fill="#10b981" />
              <circle cx={i * 80 + 40} cy={getY(d.sensor2)} r="4" fill="#3b82f6" />
              <circle cx={i * 80 + 40} cy={getY(d.sensor3)} r="4" fill="#8b5cf6" />
            </g>
          ))}

          {data.map((d, i) => (
            <text
              key={i}
              x={i * 80 + 40}
              y="190"
              textAnchor="middle"
              className="text-xs fill-muted-foreground"
            >
              {d.time}
            </text>
          ))}
        </svg>

        <div className="flex justify-center mt-4 space-x-6">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div>
            <span className="text-sm text-muted-foreground">Sensor 1</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-sm text-muted-foreground">Sensor 2</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
            <span className="text-sm text-muted-foreground">Sensor 3</span>
          </div>
        </div>
      </div>
    </div>
  );
}