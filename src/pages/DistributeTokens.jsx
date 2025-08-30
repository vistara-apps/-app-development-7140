import { useState } from 'react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs';
import { Send, Plus, Trash2, Calendar, Users } from 'lucide-react';

export function DistributeTokens() {
  const [selectedToken, setSelectedToken] = useState('');
  const [distributionType, setDistributionType] = useState('airdrop');
  const [recipients, setRecipients] = useState([
    { address: '', amount: '' }
  ]);
  const [vestingConfig, setVestingConfig] = useState({
    startDate: '',
    cliffDuration: '30',
    vestingDuration: '365',
    tokensPerPeriod: ''
  });

  const mockTokens = [
    { address: '0x1234...', name: 'MyToken', symbol: 'MTK', balance: '1000000' },
    { address: '0x5678...', name: 'GameToken', symbol: 'GAME', balance: '500000' },
  ];

  const addRecipient = () => {
    setRecipients([...recipients, { address: '', amount: '' }]);
  };

  const removeRecipient = (index) => {
    setRecipients(recipients.filter((_, i) => i !== index));
  };

  const updateRecipient = (index, field, value) => {
    const updated = recipients.map((recipient, i) => 
      i === index ? { ...recipient, [field]: value } : recipient
    );
    setRecipients(updated);
  };

  const getTotalDistribution = () => {
    return recipients.reduce((total, recipient) => {
      return total + (parseFloat(recipient.amount) || 0);
    }, 0);
  };

  const handleDistribute = () => {
    if (!selectedToken) {
      alert('Please select a token');
      return;
    }

    const validRecipients = recipients.filter(r => r.address && r.amount);
    if (validRecipients.length === 0) {
      alert('Please add at least one valid recipient');
      return;
    }

    // Simulate distribution
    alert(`Distribution started for ${validRecipients.length} recipients!`);
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Distribute Tokens</h1>
        <p className="text-text-secondary">
          Send tokens to investors with flexible distribution options including airdrops and vesting schedules.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Token Selection */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <h2 className="text-xl font-semibold text-text-primary">Select Token</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockTokens.map((token) => (
              <button
                key={token.address}
                onClick={() => setSelectedToken(token.address)}
                className={`w-full p-4 rounded-lg border text-left transition-colors ${
                  selectedToken === token.address
                    ? 'border-primary bg-primary/10'
                    : 'border-surface/20 hover:border-surface/40'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{token.symbol[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">{token.name}</p>
                    <p className="text-sm text-text-secondary">{token.symbol}</p>
                    <p className="text-xs text-text-secondary">
                      Balance: {Number(token.balance).toLocaleString()}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Distribution Configuration */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <h2 className="text-xl font-semibold text-text-primary">Distribution Settings</h2>
          </CardHeader>
          <CardContent>
            <Tabs value={distributionType} onValueChange={setDistributionType}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="airdrop">Airdrop</TabsTrigger>
                <TabsTrigger value="vesting">Vesting</TabsTrigger>
              </TabsList>

              <TabsContent value="airdrop" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-text-primary">Recipients</h3>
                  <Button onClick={addRecipient} size="sm" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Recipient
                  </Button>
                </div>

                <div className="space-y-3">
                  {recipients.map((recipient, index) => (
                    <div key={index} className="flex space-x-3">
                      <Input
                        placeholder="Wallet Address (0x...)"
                        value={recipient.address}
                        onChange={(e) => updateRecipient(index, 'address', e.target.value)}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        placeholder="Amount"
                        value={recipient.amount}
                        onChange={(e) => updateRecipient(index, 'amount', e.target.value)}
                        className="w-32"
                      />
                      {recipients.length > 1 && (
                        <Button
                          onClick={() => removeRecipient(index)}
                          variant="outline"
                          size="sm"
                          className="px-3"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="bg-bg rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Total Distribution:</span>
                    <span className="text-xl font-bold text-text-primary">
                      {getTotalDistribution().toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-text-secondary">Valid Recipients:</span>
                    <span className="text-text-primary">
                      {recipients.filter(r => r.address && r.amount).length}
                    </span>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="vesting" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="date"
                    label="Start Date"
                    value={vestingConfig.startDate}
                    onChange={(e) => setVestingConfig(prev => ({
                      ...prev,
                      startDate: e.target.value
                    }))}
                  />
                  <Input
                    type="number"
                    label="Cliff Duration (days)"
                    value={vestingConfig.cliffDuration}
                    onChange={(e) => setVestingConfig(prev => ({
                      ...prev,
                      cliffDuration: e.target.value
                    }))}
                  />
                  <Input
                    type="number"
                    label="Vesting Duration (days)"
                    value={vestingConfig.vestingDuration}
                    onChange={(e) => setVestingConfig(prev => ({
                      ...prev,
                      vestingDuration: e.target.value
                    }))}
                  />
                  <Input
                    type="number"
                    label="Tokens per Period"
                    value={vestingConfig.tokensPerPeriod}
                    onChange={(e) => setVestingConfig(prev => ({
                      ...prev,
                      tokensPerPeriod: e.target.value
                    }))}
                  />
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium text-text-primary">Vesting Recipients</h4>
                  {recipients.map((recipient, index) => (
                    <div key={index} className="flex space-x-3">
                      <Input
                        placeholder="Wallet Address (0x...)"
                        value={recipient.address}
                        onChange={(e) => updateRecipient(index, 'address', e.target.value)}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        placeholder="Total Amount"
                        value={recipient.amount}
                        onChange={(e) => updateRecipient(index, 'amount', e.target.value)}
                        className="w-32"
                      />
                      {recipients.length > 1 && (
                        <Button
                          onClick={() => removeRecipient(index)}
                          variant="outline"
                          size="sm"
                          className="px-3"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button onClick={addRecipient} size="sm" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Recipient
                  </Button>
                </div>
              </TabsContent>
            </Tabs>

            <Button 
              onClick={handleDistribute} 
              className="w-full mt-6"
              disabled={!selectedToken}
            >
              <Send className="w-4 h-4 mr-2" />
              Start Distribution
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Distribution History */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold text-text-primary">Recent Distributions</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { token: 'GameToken (GAME)', recipients: 25, amount: '50,000', type: 'Airdrop', status: 'Completed', date: '2024-01-15' },
              { token: 'DeFiToken (DEFI)', recipients: 10, amount: '100,000', type: 'Vesting', status: 'Active', date: '2024-01-14' },
              { token: 'MyToken (MTK)', recipients: 5, amount: '25,000', type: 'Airdrop', status: 'Completed', date: '2024-01-13' },
            ].map((distribution, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-bg rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                    <Send className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">{distribution.token}</p>
                    <p className="text-sm text-text-secondary">
                      {distribution.amount} tokens to {distribution.recipients} recipients
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    distribution.status === 'Completed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {distribution.status}
                  </span>
                  <p className="text-sm text-text-secondary mt-1">{distribution.date}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}