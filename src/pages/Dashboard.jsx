import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Coins, Send, Layers, TrendingUp, Users, DollarSign } from 'lucide-react';

export function Dashboard() {
  const stats = [
    { name: 'Total Tokens Created', value: '12', icon: Coins, color: 'text-primary' },
    { name: 'Active Distributions', value: '4', icon: Send, color: 'text-accent' },
    { name: 'Staking Pools', value: '3', icon: Layers, color: 'text-yellow-500' },
    { name: 'Total Raised', value: '$24.5K', icon: DollarSign, color: 'text-green-500' },
  ];

  const recentActivities = [
    { action: 'Token Created', name: 'DeFiToken (DEFI)', time: '2 hours ago', status: 'success' },
    { action: 'Distribution Started', name: 'GameToken to 50 investors', time: '4 hours ago', status: 'pending' },
    { action: 'Staking Pool Created', name: 'DEFI Staking Pool', time: '1 day ago', status: 'success' },
    { action: 'Liquidity Added', name: 'GAME/ETH Pool', time: '2 days ago', status: 'success' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-text-primary">
          Launch your crypto fundraising,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            no code required
          </span>
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Create tokens, distribute to investors, and manage staking pools with our intuitive no-code platform.
        </p>
        <div className="flex justify-center space-x-4">
          <Button asChild size="lg">
            <Link to="/create-token">Create Your First Token</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/projects">View Projects</Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.name} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">{stat.name}</p>
                    <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold text-text-primary">Quick Actions</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button asChild variant="outline" className="h-auto p-4 flex-col space-y-2">
              <Link to="/create-token">
                <Coins className="w-6 h-6" />
                <span>Create Token</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto p-4 flex-col space-y-2">
              <Link to="/distribute">
                <Send className="w-6 h-6" />
                <span>Distribute Tokens</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto p-4 flex-col space-y-2">
              <Link to="/staking">
                <Layers className="w-6 h-6" />
                <span>Setup Staking</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto p-4 flex-col space-y-2">
              <Link to="/projects">
                <TrendingUp className="w-6 h-6" />
                <span>View Analytics</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold text-text-primary">Recent Activity</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-md">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-500' : 
                    activity.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                  <div>
                    <p className="font-medium text-text-primary">{activity.action}</p>
                    <p className="text-sm text-text-secondary">{activity.name}</p>
                  </div>
                </div>
                <span className="text-sm text-text-secondary">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}