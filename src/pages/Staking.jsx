import { useState } from 'react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs';
import { Layers, Plus, TrendingUp, Clock, DollarSign } from 'lucide-react';

export function Staking() {
  const [newPool, setNewPool] = useState({
    token: '',
    rewardRate: '',
    lockPeriod: '30',
    minStake: '',
    maxStake: '',
    poolCap: ''
  });

  const mockTokens = [
    { address: '0x1234...', name: 'MyToken', symbol: 'MTK', balance: '1000000' },
    { address: '0x5678...', name: 'GameToken', symbol: 'GAME', balance: '500000' },
  ];

  const stakingPools = [
    {
      id: 1,
      token: 'GameToken (GAME)',
      rewardRate: '12%',
      lockPeriod: '30 days',
      totalStaked: '125,000',
      participants: 45,
      status: 'Active'
    },
    {
      id: 2,
      token: 'DeFiToken (DEFI)',
      rewardRate: '8%',
      lockPeriod: '90 days',
      totalStaked: '300,000',
      participants: 78,
      status: 'Active'
    },
  ];

  const handleCreatePool = () => {
    if (!newPool.token || !newPool.rewardRate || !newPool.minStake) {
      alert('Please fill in all required fields');
      return;
    }
    
    alert('Staking pool created successfully!');
    setNewPool({
      token: '',
      rewardRate: '',
      lockPeriod: '30',
      minStake: '',
      maxStake: '',
      poolCap: ''
    });
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Staking Pools</h1>
        <p className="text-text-secondary">
          Create and manage staking pools to incentivize long-term token holding and community engagement.
        </p>
      </div>

      <Tabs defaultValue="pools" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pools">Active Pools</TabsTrigger>
          <TabsTrigger value="create">Create Pool</TabsTrigger>
        </TabsList>

        <TabsContent value="pools" className="space-y-6">
          <div className="grid gap-6">
            {stakingPools.map((pool) => (
              <Card key={pool.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                        <Layers className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-text-primary">{pool.token}</h3>
                        <p className="text-text-secondary">Staking Pool</p>
                      </div>
                    </div>
                    <span className="inline-flex px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
                      {pool.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-bg rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <TrendingUp className="w-4 h-4 text-accent" />
                        <span className="text-sm text-text-secondary">APR</span>
                      </div>
                      <p className="text-xl font-bold text-text-primary">{pool.rewardRate}</p>
                    </div>
                    
                    <div className="bg-bg rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <Clock className="w-4 h-4 text-accent" />
                        <span className="text-sm text-text-secondary">Lock Period</span>
                      </div>
                      <p className="text-xl font-bold text-text-primary">{pool.lockPeriod}</p>
                    </div>
                    
                    <div className="bg-bg rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <DollarSign className="w-4 h-4 text-accent" />
                        <span className="text-sm text-text-secondary">Total Staked</span>
                      </div>
                      <p className="text-xl font-bold text-text-primary">{pool.totalStaked}</p>
                    </div>
                    
                    <div className="bg-bg rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <Layers className="w-4 h-4 text-accent" />
                        <span className="text-sm text-text-secondary">Participants</span>
                      </div>
                      <p className="text-xl font-bold text-text-primary">{pool.participants}</p>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 mt-4">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      Manage Pool
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="create" className="space-y-6">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-text-primary">Create New Staking Pool</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-text-primary mb-2 block">
                  Select Token
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {mockTokens.map((token) => (
                    <button
                      key={token.address}
                      onClick={() => setNewPool(prev => ({ ...prev, token: token.address }))}
                      className={`p-3 rounded-lg border text-left transition-colors ${
                        newPool.token === token.address
                          ? 'border-primary bg-primary/10'
                          : 'border-surface/20 hover:border-surface/40'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">{token.symbol[0]}</span>
                        </div>
                        <div>
                          <p className="font-medium text-text-primary">{token.name}</p>
                          <p className="text-sm text-text-secondary">{token.symbol}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Annual Reward Rate (%)"
                  type="number"
                  placeholder="e.g., 12"
                  value={newPool.rewardRate}
                  onChange={(e) => setNewPool(prev => ({ ...prev, rewardRate: e.target.value }))}
                />
                
                <Input
                  label="Lock Period (days)"
                  type="number"
                  value={newPool.lockPeriod}
                  onChange={(e) => setNewPool(prev => ({ ...prev, lockPeriod: e.target.value }))}
                />
                
                <Input
                  label="Minimum Stake Amount"
                  type="number"
                  placeholder="e.g., 100"
                  value={newPool.minStake}
                  onChange={(e) => setNewPool(prev => ({ ...prev, minStake: e.target.value }))}
                />
                
                <Input
                  label="Maximum Stake Amount (Optional)"
                  type="number"
                  placeholder="e.g., 10000"
                  value={newPool.maxStake}
                  onChange={(e) => setNewPool(prev => ({ ...prev, maxStake: e.target.value }))}
                />
                
                <Input
                  label="Pool Cap (Optional)"
                  type="number"
                  placeholder="e.g., 1000000"
                  value={newPool.poolCap}
                  onChange={(e) => setNewPool(prev => ({ ...prev, poolCap: e.target.value }))}
                  className="md:col-span-2"
                />
              </div>

              <div className="bg-bg rounded-lg p-4 space-y-2">
                <h4 className="font-medium text-text-primary">Pool Preview</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-text-secondary">Selected Token:</span>
                    <p className="font-medium text-text-primary">
                      {newPool.token ? mockTokens.find(t => t.address === newPool.token)?.name : 'None'}
                    </p>
                  </div>
                  <div>
                    <span className="text-text-secondary">Reward Rate:</span>
                    <p className="font-medium text-text-primary">{newPool.rewardRate || '0'}% APR</p>
                  </div>
                  <div>
                    <span className="text-text-secondary">Lock Period:</span>
                    <p className="font-medium text-text-primary">{newPool.lockPeriod} days</p>
                  </div>
                  <div>
                    <span className="text-text-secondary">Min Stake:</span>
                    <p className="font-medium text-text-primary">{newPool.minStake || '0'} tokens</p>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleCreatePool} 
                className="w-full"
                disabled={!newPool.token || !newPool.rewardRate || !newPool.minStake}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Staking Pool
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}