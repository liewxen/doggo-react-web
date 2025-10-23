'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ShadcnLineChart } from '@/components/charts';
import { ShadcnBarChart } from '@/components/charts';
import { LottieAnimation } from '@/components/animations';
import {
  Server,
  Cpu,
  HardDrive,
  Wifi,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Database,
  Globe,
  Shield
} from 'lucide-react';

// Mock data for system monitoring
const systemMetrics = {
  servers: [
    {
      id: 1,
      name: 'Web Server 01',
      status: 'online',
      cpu: 72,
      memory: 68,
      disk: 45,
      uptime: '15 days, 3h 42m',
      location: 'Data Center A',
      lastCheck: '30s ago'
    },
    {
      id: 2,
      name: 'Database Server',
      status: 'online',
      cpu: 45,
      memory: 89,
      disk: 78,
      uptime: '22 days, 12h 15m',
      location: 'Data Center A',
      lastCheck: '45s ago'
    },
    {
      id: 3,
      name: 'API Gateway',
      status: 'warning',
      cpu: 91,
      memory: 76,
      disk: 34,
      uptime: '8 days, 7h 23m',
      location: 'Data Center B',
      lastCheck: '1m ago'
    },
    {
      id: 4,
      name: 'Backup Server',
      status: 'offline',
      cpu: 0,
      memory: 0,
      disk: 92,
      uptime: '0 days, 0h 0m',
      location: 'Data Center C',
      lastCheck: '15m ago'
    }
  ],
  networkTraffic: [
    { time: '00:00', incoming: 120, outgoing: 80, total: 200 },
    { time: '04:00', incoming: 95, outgoing: 65, total: 160 },
    { time: '08:00', incoming: 180, outgoing: 120, total: 300 },
    { time: '12:00', incoming: 250, outgoing: 180, total: 430 },
    { time: '16:00', incoming: 220, outgoing: 160, total: 380 },
    { time: '20:00', incoming: 190, outgoing: 130, total: 320 },
  ],
  responseTime: [
    { time: '00:00', api: 45, web: 120, database: 25 },
    { time: '04:00', api: 38, web: 95, database: 22 },
    { time: '08:00', api: 52, web: 140, database: 35 },
    { time: '12:00', api: 68, web: 180, database: 42 },
    { time: '16:00', api: 61, web: 165, database: 38 },
    { time: '20:00', api: 49, web: 135, database: 28 },
  ]
};

const securityAlerts = [
  { id: 1, type: 'critical', message: 'Multiple failed login attempts detected', time: '2 min ago', source: 'Authentication Service' },
  { id: 2, type: 'warning', message: 'High CPU usage on API Gateway', time: '5 min ago', source: 'System Monitor' },
  { id: 3, type: 'info', message: 'Backup completed successfully', time: '15 min ago', source: 'Backup Service' },
  { id: 4, type: 'warning', message: 'Disk space low on Database Server', time: '23 min ago', source: 'Storage Monitor' },
];

const performanceMetrics = [
  { name: 'Average Response Time', value: '142ms', change: '+12ms', trend: 'up' },
  { name: 'Throughput', value: '2,847 req/min', change: '+156 req/min', trend: 'up' },
  { name: 'Error Rate', value: '0.23%', change: '-0.05%', trend: 'down' },
  { name: 'Active Connections', value: '1,234', change: '+89', trend: 'up' },
];

export default function SystemMonitoring() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'offline':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      online: 'secondary',
      warning: 'destructive',
      offline: 'destructive'
    } as const;
    return variants[status as keyof typeof variants] || 'secondary';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center space-x-4">
          <h1 className="text-3xl font-bold tracking-tight">System Monitoring</h1>
          <LottieAnimation
            animationPath="/animations/globe.json"
            width={40}
            height={40}
            className="opacity-80"
          />
        </div>
        <p className="text-muted-foreground">
          Real-time monitoring of servers, network, and system performance
        </p>
        <p className="text-sm text-muted-foreground">
          Last updated: {isClient && currentTime ? currentTime.toLocaleTimeString() : 'Loading...'}
        </p>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
              {index === 0 && (
                <LottieAnimation
                  animationPath="/animations/sync-loading-black.json"
                  width={20}
                  height={20}
                  className="opacity-60"
                />
              )}
              {index === 1 && (
                <LottieAnimation
                  animationPath="/animations/server.json"
                  width={20}
                  height={20}
                  className="opacity-60"
                />
              )}
              {index === 2 && (
                <LottieAnimation
                  animationPath="/animations/error.json"
                  width={20}
                  height={20}
                  className="opacity-60"
                />
              )}
              {index === 3 && (
                <LottieAnimation
                  animationPath="/animations/connecting.json"
                  width={20}
                  height={20}
                  className="opacity-60"
                />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className={`text-xs ${
                metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {metric.change} from last hour
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Server Status Grid */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Server Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {systemMetrics.servers.map((server) => (
            <Card key={server.id} className="relative">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-2">
                      <LottieAnimation
                        animationPath={server.status === 'online' ? "/animations/tick.json" :
                                     server.status === 'warning' ? "/animations/wrench.json" :
                                     "/animations/x.json"}
                        width={24}
                        height={24}
                        loop={server.status !== 'online'}
                      />
                      <CardTitle className="text-lg">{server.name}</CardTitle>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={getStatusBadge(server.status)} className="text-xs">
                      {server.status}
                    </Badge>
                  </div>
                </div>
                <CardDescription>{server.location}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Cpu className="h-3 w-3" />
                        <span>CPU Usage</span>
                      </div>
                      <span className="font-medium">{server.cpu}%</span>
                    </div>
                    <Progress value={server.cpu} className="h-2" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Database className="h-3 w-3" />
                        <span>Memory</span>
                      </div>
                      <span className="font-medium">{server.memory}%</span>
                    </div>
                    <Progress value={server.memory} className="h-2" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <HardDrive className="h-3 w-3" />
                        <span>Disk Usage</span>
                      </div>
                      <span className="font-medium">{server.disk}%</span>
                    </div>
                    <Progress value={server.disk} className="h-2" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Uptime</span>
                    </div>
                    <p className="text-sm font-medium">{server.uptime}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-1">
                      <Activity className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Last Check</span>
                    </div>
                    <p className="text-sm font-medium">{server.lastCheck}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Wifi className="h-5 w-5" />
              <span>Network Traffic (Mbps)</span>
            </CardTitle>
            <CardDescription>24-hour network traffic monitoring</CardDescription>
          </CardHeader>
          <CardContent>
            <ShadcnLineChart
              data={systemMetrics.networkTraffic.map(item => ({
                time: item.time,
                sensor1: item.incoming,
                sensor2: item.outgoing,
                sensor3: item.total
              }))}
              title=""
              description=""
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="h-5 w-5" />
              <span>Response Times (ms)</span>
            </CardTitle>
            <CardDescription>Service response time performance</CardDescription>
          </CardHeader>
          <CardContent>
            <ShadcnLineChart
              data={systemMetrics.responseTime.map(item => ({
                time: item.time,
                sensor1: item.api,
                sensor2: item.web,
                sensor3: item.database
              }))}
              title=""
              description=""
            />
          </CardContent>
        </Card>
      </div>

      {/* Security Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5" />
            <span>Security & System Alerts</span>
          </CardTitle>
          <CardDescription>Recent security events and system notifications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {securityAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start space-x-3 p-4 rounded-lg border bg-muted/20"
              >
                <div className={`w-3 h-3 rounded-full mt-1 ${
                  alert.type === 'critical' ? 'bg-red-500' :
                  alert.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                }`}></div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <Badge
                      variant={alert.type === 'critical' ? 'destructive' :
                              alert.type === 'warning' ? 'destructive' : 'secondary'}
                      className="text-xs"
                    >
                      {alert.type}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Source: {alert.source}</span>
                    <span>{alert.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Health Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center space-x-2">
              <span>System Health</span>
              <LottieAnimation
                animationPath="/animations/tick.json"
                width={20}
                height={20}
                loop={false}
              />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-green-600">98.7%</div>
              <p className="text-sm text-muted-foreground">Overall uptime</p>
              <Badge variant="secondary" className="text-xs">Excellent</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center space-x-2">
              <span>Active Incidents</span>
              <LottieAnimation
                animationPath="/animations/wrench.json"
                width={20}
                height={20}
              />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-yellow-600">2</div>
              <p className="text-sm text-muted-foreground">Require attention</p>
              <Badge variant="destructive" className="text-xs">Monitor</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center space-x-2">
              <span>Performance Score</span>
              <LottieAnimation
                animationPath="/animations/sync-loading-black.json"
                width={20}
                height={20}
              />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-blue-600">94/100</div>
              <p className="text-sm text-muted-foreground">Performance rating</p>
              <Badge variant="secondary" className="text-xs">Very Good</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}