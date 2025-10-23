'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

// Mock alarm data
const mockAlarms = [
  {
    id: 'ALM-001',
    timestamp: '2024-01-15 14:30:25',
    device: 'Building A - Sensor 1',
    location: 'Building A, Floor 2',
    type: 'Temperature',
    severity: 'Critical',
    status: 'Active',
    message: 'Temperature exceeded threshold (35°C)',
    threshold: '30°C',
    currentValue: '35.2°C',
    duration: '00:15:30',
    acknowledged: false,
    acknowledgedBy: null,
  },
  {
    id: 'ALM-002',
    timestamp: '2024-01-15 13:45:12',
    device: 'Building C - Security Camera 3',
    location: 'Building C, Entrance',
    type: 'Connection',
    severity: 'High',
    status: 'Resolved',
    message: 'Device offline - No response',
    threshold: 'N/A',
    currentValue: 'Offline',
    duration: '01:23:45',
    acknowledged: true,
    acknowledgedBy: 'John Smith',
  },
  {
    id: 'ALM-003',
    timestamp: '2024-01-15 12:20:08',
    device: 'Warehouse 1 - Motion Detector',
    location: 'Warehouse 1, Zone A',
    type: 'Motion',
    severity: 'Medium',
    status: 'Active',
    message: 'Unusual motion pattern detected',
    threshold: 'Normal Pattern',
    currentValue: 'Abnormal',
    duration: '02:45:15',
    acknowledged: true,
    acknowledgedBy: 'Sarah Wilson',
  },
  {
    id: 'ALM-004',
    timestamp: '2024-01-15 11:15:33',
    device: 'Building B - HVAC System',
    location: 'Building B, Mechanical Room',
    type: 'Energy',
    severity: 'Low',
    status: 'Resolved',
    message: 'Energy consumption above normal',
    threshold: '2.5 kWh',
    currentValue: '3.1 kWh',
    duration: '03:12:22',
    acknowledged: true,
    acknowledgedBy: 'Mike Johnson',
  },
  {
    id: 'ALM-005',
    timestamp: '2024-01-15 10:30:45',
    device: 'Building A - Door Sensor 2',
    location: 'Building A, Main Entrance',
    type: 'Security',
    severity: 'High',
    status: 'Active',
    message: 'Door left open beyond time limit',
    threshold: '5 minutes',
    currentValue: '12 minutes',
    duration: '00:07:15',
    acknowledged: false,
    acknowledgedBy: null,
  },
  {
    id: 'ALM-006',
    timestamp: '2024-01-15 09:45:18',
    device: 'Building C - Smart Light Panel',
    location: 'Building C, Floor 3',
    type: 'Power',
    severity: 'Medium',
    status: 'Resolved',
    message: 'Power fluctuation detected',
    threshold: '220V ±5%',
    currentValue: '198V',
    duration: '00:25:40',
    acknowledged: true,
    acknowledgedBy: 'Lisa Brown',
  },
  {
    id: 'ALM-007',
    timestamp: '2024-01-15 08:20:55',
    device: 'Warehouse 1 - Temperature Monitor',
    location: 'Warehouse 1, Cold Storage',
    type: 'Temperature',
    severity: 'Critical',
    status: 'Resolved',
    message: 'Temperature below critical threshold',
    threshold: '-18°C',
    currentValue: '-22.5°C',
    duration: '01:15:30',
    acknowledged: true,
    acknowledgedBy: 'David Chen',
  },
  {
    id: 'ALM-008',
    timestamp: '2024-01-15 07:10:12',
    device: 'Building B - Air Quality Sensor',
    location: 'Building B, Office Area',
    type: 'Air Quality',
    severity: 'Medium',
    status: 'Active',
    message: 'CO2 levels elevated',
    threshold: '1000 ppm',
    currentValue: '1250 ppm',
    duration: '07:45:20',
    acknowledged: true,
    acknowledgedBy: 'Anna Martinez',
  },
];

const getSeverityColor = (severity: string) => {
  switch (severity.toLowerCase()) {
    case 'critical':
      return 'destructive';
    case 'high':
      return 'default';
    case 'medium':
      return 'secondary';
    case 'low':
      return 'outline';
    default:
      return 'secondary';
  }
};

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'active':
      return 'destructive';
    case 'resolved':
      return 'default';
    case 'acknowledged':
      return 'secondary';
    default:
      return 'outline';
  }
};

export default function AlarmsPage() {
  const [selectedAlarm, setSelectedAlarm] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const filteredAlarms = mockAlarms.filter(alarm => {
    if (filter === 'all') return true;
    if (filter === 'active') return alarm.status === 'Active';
    if (filter === 'resolved') return alarm.status === 'Resolved';
    if (filter === 'critical') return alarm.severity === 'Critical';
    return true;
  });

  const handleAcknowledge = (alarmId: string) => {
    // In a real app, this would call an API
    console.log('Acknowledging alarm:', alarmId);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Alarm Management
        </h1>
        <p className="text-muted-foreground">
          Monitor and manage system alerts and notifications
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
        >
          All Alarms
        </Button>
        <Button
          variant={filter === 'active' ? 'default' : 'outline'}
          onClick={() => setFilter('active')}
        >
          Active
        </Button>
        <Button
          variant={filter === 'resolved' ? 'default' : 'outline'}
          onClick={() => setFilter('resolved')}
        >
          Resolved
        </Button>
        <Button
          variant={filter === 'critical' ? 'default' : 'outline'}
          onClick={() => setFilter('critical')}
        >
          Critical
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Alarms</CardTitle>
            <span className="text-2xl">🚨</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAlarms.length}</div>
            <p className="text-xs text-muted-foreground">
              Last 24 hours
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alarms</CardTitle>
            <span className="text-2xl">🔴</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {mockAlarms.filter(a => a.status === 'Active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Requires attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Alarms</CardTitle>
            <span className="text-2xl">⚠️</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {mockAlarms.filter(a => a.severity === 'Critical').length}
            </div>
            <p className="text-xs text-muted-foreground">
              High priority
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
            <span className="text-2xl">✅</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              {mockAlarms.filter(a => a.status === 'Resolved').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Successfully handled
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alarm Table */}
      <Card>
        <CardHeader>
          <CardTitle>Alarm Log</CardTitle>
          <CardDescription>
            Showing {filteredAlarms.length} of {mockAlarms.length} alarms
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Device</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAlarms.map((alarm) => (
                <TableRow
                  key={alarm.id}
                  className={`cursor-pointer ${selectedAlarm === alarm.id ? 'bg-muted/50' : ''}`}
                  onClick={() => setSelectedAlarm(selectedAlarm === alarm.id ? null : alarm.id)}
                >
                  <TableCell className="font-medium">{alarm.id}</TableCell>
                  <TableCell className="text-sm">{alarm.timestamp}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{alarm.device}</div>
                      <div className="text-xs text-muted-foreground">{alarm.location}</div>
                    </div>
                  </TableCell>
                  <TableCell>{alarm.type}</TableCell>
                  <TableCell>
                    <Badge variant={getSeverityColor(alarm.severity)}>
                      {alarm.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(alarm.status)}>
                      {alarm.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">{alarm.message}</TableCell>
                  <TableCell className="text-sm">{alarm.duration}</TableCell>
                  <TableCell>
                    {alarm.status === 'Active' && !alarm.acknowledged && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAcknowledge(alarm.id);
                        }}
                      >
                        Acknowledge
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Alarm Details */}
      {selectedAlarm && (
        <Card>
          <CardHeader>
            <CardTitle>Alarm Details - {selectedAlarm}</CardTitle>
          </CardHeader>
          <CardContent>
            {(() => {
              const alarm = mockAlarms.find(a => a.id === selectedAlarm);
              if (!alarm) return null;

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Device Information</h4>
                    <p className="text-sm text-muted-foreground">Device: {alarm.device}</p>
                    <p className="text-sm text-muted-foreground">Location: {alarm.location}</p>
                    <p className="text-sm text-muted-foreground">Type: {alarm.type}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Alarm Details</h4>
                    <p className="text-sm text-muted-foreground">Severity: {alarm.severity}</p>
                    <p className="text-sm text-muted-foreground">Status: {alarm.status}</p>
                    <p className="text-sm text-muted-foreground">Duration: {alarm.duration}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Values</h4>
                    <p className="text-sm text-muted-foreground">Threshold: {alarm.threshold}</p>
                    <p className="text-sm text-muted-foreground">Current: {alarm.currentValue}</p>
                    {alarm.acknowledgedBy && (
                      <p className="text-sm text-muted-foreground">Acknowledged by: {alarm.acknowledgedBy}</p>
                    )}
                  </div>
                  <div className="md:col-span-2 lg:col-span-3">
                    <h4 className="font-medium mb-2">Message</h4>
                    <p className="text-sm">{alarm.message}</p>
                  </div>
                </div>
              );
            })()}
          </CardContent>
        </Card>
      )}
    </div>
  );
}