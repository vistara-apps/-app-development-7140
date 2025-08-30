import { useState } from 'react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs';
import { Coins, Send, Layers, TrendingUp, Calendar, Users, ExternalLink } from 'lucide-react';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      name: 'GameToken',
      symbol: 'GAME',
      contractAddress: '0x1234567890123456789012345678901234567890',
      chain: 'Polygon',
      totalSupply: '1000000',
      createdAt: '2024-01-10',
      status: 'Active',
      distributions: 3,
      stakingPools: 1,
      totalRaised: '$12,500',
      holders: 125,
      description: 'A gaming utility token for our play-to-earn ecosystem.',
    },
    {
      id: 2,
      name: 'DeFiToken',
      symbol: 'DEFI',
      contractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
      chain: 'Ethereum',
      totalSupply: '500000',
      createdAt: '2024-01-05',
      status: 'Active',
      distributions: 2,
      stakingPools: 2,
      totalRaised: '$25,000',
      holders: 89,
      description: 'Governance token for our DeFi protocol.',
    },
  ];

  const getProjectStats = (project) => [
    { label: 'Total Supply', value: Number(project.totalSupply).toLocaleString(), icon: Coins },
    { label: 'Distributions', value: project.distributions, icon: Send },
    { label: 'Staking Pools', value: project.stakingPools, icon: Layers },
    { label: 'Total Holders', value: project.holders, icon: Users },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">My Projects</h1>
        <p className="text-text-secondary">
          Manage and monitor all your token projects in one place.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Projects List */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-semibold text-text-primary">Projects</h2>
          {projects.map((project) => (
            <Card 
              key={project.id}
              className={`cursor-pointer transition-colors ${
                selectedProject?.id === project.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedProject(project)}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{project.symbol[0]}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary">{project.name}</h3>
                    <p className="text-sm text-text-secondary">{project.symbol}</p>
                    <p className="text-xs text-text-secondary">{project.chain}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    project.status === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Details */}
        <div className="lg:col-span-2">
          {selectedProject ? (
            <div className="space-y-6">
              {/* Project Header */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                        <span className="text-white text-xl font-bold">{selectedProject.symbol[0]}</span>
                      </div>
                      <div>
                        <h1 className="text-2xl font-bold text-text-primary">{selectedProject.name}</h1>
                        <p className="text-text-secondary">{selectedProject.symbol} • {selectedProject.chain}</p>
                        <p className="text-sm text-text-secondary mt-1">{selectedProject.description}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View on Explorer
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {getProjectStats(selectedProject).map((stat) => {
                      const Icon = stat.icon;
                      return (
                        <div key={stat.label} className="bg-bg rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-1">
                            <Icon className="w-4 h-4 text-accent" />
                            <span className="text-sm text-text-secondary">{stat.label}</span>
                          </div>
                          <p className="text-xl font-bold text-text-primary">{stat.value}</p>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Project Analytics */}
              <Tabs defaultValue="overview">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="distributions">Distributions</TabsTrigger>
                  <TabsTrigger value="staking">Staking</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold text-text-primary">Token Information</h3>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-text-secondary">Contract Address:</span>
                          <p className="font-mono text-text-primary break-all">{selectedProject.contractAddress}</p>
                        </div>
                        <div>
                          <span className="text-text-secondary">Created:</span>
                          <p className="text-text-primary">{selectedProject.createdAt}</p>
                        </div>
                        <div>
                          <span className="text-text-secondary">Total Raised:</span>
                          <p className="text-text-primary font-semibold">{selectedProject.totalRaised}</p>
                        </div>
                        <div>
                          <span className="text-text-secondary">Network:</span>
                          <p className="text-text-primary">{selectedProject.chain}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-text-secondary">Recent Distributions</p>
                            <p className="text-2xl font-bold text-text-primary">{selectedProject.distributions}</p>
                          </div>
                          <Send className="w-8 h-8 text-primary" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-text-secondary">Active Staking Pools</p>
                            <p className="text-2xl font-bold text-text-primary">{selectedProject.stakingPools}</p>
                          </div>
                          <Layers className="w-8 h-8 text-accent" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="distributions">
                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold text-text-primary">Distribution History</h3>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { type: 'Airdrop', recipients: 50, amount: '25,000', date: '2024-01-15', status: 'Completed' },
                          { type: 'Vesting', recipients: 10, amount: '50,000', date: '2024-01-12', status: 'Active' },
                          { type: 'Airdrop', recipients: 25, amount: '12,500', date: '2024-01-10', status: 'Completed' },
                        ].map((dist, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-lg">
                            <div>
                              <p className="font-medium text-text-primary">{dist.type}</p>
                              <p className="text-sm text-text-secondary">
                                {dist.amount} tokens to {dist.recipients} recipients
                              </p>
                            </div>
                            <div className="text-right">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                dist.status === 'Completed' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {dist.status}
                              </span>
                              <p className="text-sm text-text-secondary mt-1">{dist.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="staking">
                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold text-text-primary">Staking Pools</h3>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { apr: '12%', period: '30 days', staked: '75,000', participants: 45, status: 'Active' },
                        ].map((pool, index) => (
                          <div key={index} className="p-4 bg-bg rounded-lg">
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <p className="text-sm text-text-secondary">APR</p>
                                <p className="font-bold text-text-primary">{pool.apr}</p>
                              </div>
                              <div>
                                <p className="text-sm text-text-secondary">Lock Period</p>
                                <p className="font-bold text-text-primary">{pool.period}</p>
                              </div>
                              <div>
                                <p className="text-sm text-text-secondary">Total Staked</p>
                                <p className="font-bold text-text-primary">{pool.staked}</p>
                              </div>
                              <div>
                                <p className="text-sm text-text-secondary">Participants</p>
                                <p className="font-bold text-text-primary">{pool.participants}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="analytics">
                  <div className="grid gap-4">
                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold text-text-primary">Token Metrics</h3>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-text-primary">125</p>
                            <p className="text-sm text-text-secondary">Total Holders</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-text-primary">$0.025</p>
                            <p className="text-sm text-text-secondary">Current Price</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-text-primary">$25K</p>
                            <p className="text-sm text-text-secondary">Market Cap</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-text-primary">$2.5K</p>
                            <p className="text-sm text-text-secondary">24h Volume</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold text-text-primary">Recent Transactions</h3>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between p-2 bg-bg rounded">
                            <span className="text-text-secondary">Transfer • 1,000 GAME</span>
                            <span className="text-text-primary">2 hours ago</span>
                          </div>
                          <div className="flex justify-between p-2 bg-bg rounded">
                            <span className="text-text-secondary">Stake • 5,000 GAME</span>
                            <span className="text-text-primary">4 hours ago</span>
                          </div>
                          <div className="flex justify-between p-2 bg-bg rounded">
                            <span className="text-text-secondary">Airdrop • 500 GAME</span>
                            <span className="text-text-primary">1 day ago</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Coins className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">Select a Project</h3>
                <p className="text-text-secondary">
                  Choose a project from the left to view detailed information and analytics.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}