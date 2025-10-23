interface Device {
  name: string;
  status: number;
  color: 'emerald' | 'blue' | 'purple' | 'teal' | 'orange';
}

interface BarChartProps {
  data: Device[];
  title?: string;
}

export default function BarChart({ data, title = "Device Status" }: BarChartProps) {
  return (
    <div className="bg-card text-card-foreground p-6 rounded-xl shadow-lg border">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div className="space-y-4">
        {data.map((device, index) => (
          <div key={index} className="flex items-center">
            <div className="w-32 text-sm text-muted-foreground truncate">
              {device.name}
            </div>
            <div className="flex-1 mx-4">
              <div className="w-full bg-muted rounded-full h-3">
                <div
                  className={`h-3 rounded-full bg-gradient-to-r transition-all duration-500 ${
                    device.color === 'emerald' ? 'from-emerald-400 to-emerald-600' :
                    device.color === 'blue' ? 'from-blue-400 to-blue-600' :
                    device.color === 'purple' ? 'from-purple-400 to-purple-600' :
                    device.color === 'teal' ? 'from-teal-400 to-teal-600' :
                    'from-orange-400 to-orange-600'
                  }`}
                  style={{ width: `${device.status}%` }}
                ></div>
              </div>
            </div>
            <div className="w-12 text-sm font-medium">
              {device.status}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}